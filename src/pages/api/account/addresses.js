import { getCustomerSession } from "@/lib/customerSession";
import {
  addAddress,
  deleteAddress,
  listAddresses,
  setDefaultAddress,
  updateAddress,
} from "@/lib/db/usersRepo";

export default async function handler(req, res) {
  const session = await getCustomerSession(req);
  if (!session?.userId) return res.status(401).json({ error: "Unauthorized" });

  try {
    if (req.method === "GET") {
      const addresses = await listAddresses(session.userId);
      return res.status(200).json({ addresses });
    }

    if (req.method === "POST") {
      const address = await addAddress(session.userId, req.body || {});
      return res.status(201).json({ address });
    }

    if (req.method === "PUT") {
      const { id, setDefault, ...patch } = req.body || {};
      if (!id) return res.status(400).json({ error: "Address id required" });
      const address = setDefault
        ? await setDefaultAddress(session.userId, id)
        : await updateAddress(session.userId, id, patch);
      return res.status(200).json({ address });
    }

    if (req.method === "DELETE") {
      const id = req.body?.id || req.query?.id;
      if (!id) return res.status(400).json({ error: "Address id required" });
      await deleteAddress(session.userId, id);
      return res.status(200).json({ ok: true });
    }

    res.setHeader("Allow", "GET, POST, PUT, DELETE");
    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    return res.status(400).json({ error: err.message || "Address action failed" });
  }
}
