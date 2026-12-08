import bcrypt from "bcryptjs";
import { newId, nowIso, readCollection, withDb } from "@/lib/fileDb";

function publicUser(user) {
  if (!user) return null;
  const { passwordHash, ...rest } = user;
  return rest;
}

function normalizePhone(phone) {
  return String(phone || "").replace(/\D/g, "");
}

export async function findUserByEmail(email) {
  const e = String(email || "").trim().toLowerCase();
  if (!e) return null;
  return readCollection("users").find((u) => u.email === e) || null;
}

export async function findUserByPhone(phone) {
  const p = normalizePhone(phone);
  if (p.length < 10) return null;
  return (
    readCollection("users").find((u) => normalizePhone(u.phone) === p) || null
  );
}

export async function findUserById(id) {
  if (!id) return null;
  return readCollection("users").find((u) => u.id === id) || null;
}

export async function findUserByLogin(login) {
  const value = String(login || "").trim();
  if (!value) return null;
  if (value.includes("@")) return findUserByEmail(value);
  return findUserByPhone(value);
}

export async function createUser({ name, email, phone, password }) {
  const emailNorm = String(email || "").trim().toLowerCase();
  const phoneNorm = normalizePhone(phone);
  if (!emailNorm) throw new Error("Email is required");
  if (!name?.trim()) throw new Error("Name is required");
  if (!password || password.length < 6) {
    throw new Error("Password must be at least 6 characters");
  }

  if (await findUserByEmail(emailNorm)) {
    throw new Error("An account with this email already exists");
  }
  if (phoneNorm && (await findUserByPhone(phoneNorm))) {
    throw new Error("An account with this phone already exists");
  }

  const passwordHash = await bcrypt.hash(password, 10);
  return withDb((db) => {
    const user = {
      id: newId("usr"),
      name: String(name).trim(),
      email: emailNorm,
      phone: phoneNorm,
      company: "",
      passwordHash,
      addresses: [],
      createdAt: nowIso(),
      updatedAt: nowIso(),
    };
    db.users.unshift(user);
    return publicUser(user);
  });
}

export async function verifyUserCredentials(login, password) {
  const user = await findUserByLogin(login);
  if (!user?.passwordHash) return null;
  const ok = await bcrypt.compare(String(password || ""), user.passwordHash);
  return ok ? publicUser(user) : null;
}

export async function updateUserProfile(userId, patch) {
  return withDb((db) => {
    const idx = db.users.findIndex((u) => u.id === userId);
    if (idx < 0) throw new Error("User not found");
    const cur = db.users[idx];
    const next = { ...cur };

    if (patch.name != null) next.name = String(patch.name).trim();
    if (patch.company != null) next.company = String(patch.company).trim();
    if (patch.phone != null) {
      const phoneNorm = normalizePhone(patch.phone);
      if (phoneNorm) {
        const clash = db.users.find(
          (u) => u.id !== userId && normalizePhone(u.phone) === phoneNorm
        );
        if (clash) throw new Error("Phone number already in use");
      }
      next.phone = phoneNorm;
    }
    if (patch.email != null) {
      const emailNorm = String(patch.email).trim().toLowerCase();
      if (!emailNorm) throw new Error("Email is required");
      const clash = db.users.find((u) => u.id !== userId && u.email === emailNorm);
      if (clash) throw new Error("Email already in use");
      next.email = emailNorm;
    }
    if (patch.password) {
      if (String(patch.password).length < 6) {
        throw new Error("Password must be at least 6 characters");
      }
      next.passwordHash = bcrypt.hashSync(String(patch.password), 10);
    }

    next.updatedAt = nowIso();
    db.users[idx] = next;
    return publicUser(next);
  });
}

export async function listAddresses(userId) {
  const user = await findUserById(userId);
  return user?.addresses || [];
}

export async function addAddress(userId, address) {
  return withDb((db) => {
    const idx = db.users.findIndex((u) => u.id === userId);
    if (idx < 0) throw new Error("User not found");
    const user = db.users[idx];
    const addresses = [...(user.addresses || [])];
    const row = {
      id: newId("adr"),
      label: String(address.label || "Address").trim() || "Address",
      fullName: String(address.fullName || user.name || "").trim(),
      phone: normalizePhone(address.phone || user.phone),
      address: String(address.address || "").trim(),
      city: String(address.city || "").trim(),
      state: String(address.state || "").trim(),
      pincode: String(address.pincode || "").trim(),
      company: String(address.company || "").trim(),
      isDefault: addresses.length === 0 ? true : Boolean(address.isDefault),
    };
    if (!row.address || !row.city || !row.pincode) {
      throw new Error("Address, city, and pincode are required");
    }
    if (row.isDefault) {
      for (const a of addresses) a.isDefault = false;
    }
    addresses.push(row);
    db.users[idx] = { ...user, addresses, updatedAt: nowIso() };
    return row;
  });
}

export async function updateAddress(userId, addressId, patch) {
  return withDb((db) => {
    const idx = db.users.findIndex((u) => u.id === userId);
    if (idx < 0) throw new Error("User not found");
    const user = db.users[idx];
    const addresses = [...(user.addresses || [])];
    const aIdx = addresses.findIndex((a) => a.id === addressId);
    if (aIdx < 0) throw new Error("Address not found");
    const next = {
      ...addresses[aIdx],
      ...patch,
      phone: patch.phone != null ? normalizePhone(patch.phone) : addresses[aIdx].phone,
    };
    if (next.isDefault) {
      for (const a of addresses) a.isDefault = false;
      next.isDefault = true;
    }
    addresses[aIdx] = next;
    db.users[idx] = { ...user, addresses, updatedAt: nowIso() };
    return next;
  });
}

export async function deleteAddress(userId, addressId) {
  return withDb((db) => {
    const idx = db.users.findIndex((u) => u.id === userId);
    if (idx < 0) throw new Error("User not found");
    const user = db.users[idx];
    let addresses = (user.addresses || []).filter((a) => a.id !== addressId);
    if (addresses.length && !addresses.some((a) => a.isDefault)) {
      addresses = addresses.map((a, i) => ({ ...a, isDefault: i === 0 }));
    }
    db.users[idx] = { ...user, addresses, updatedAt: nowIso() };
    return true;
  });
}

export async function setDefaultAddress(userId, addressId) {
  return updateAddress(userId, addressId, { isDefault: true });
}

export { publicUser };
