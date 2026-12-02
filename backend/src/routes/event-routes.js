import { auth } from "../middleware/auth.js";
import { Router } from "express";
import { createEvent, deleteEvent, getEventById, getEvents,
  getUpcomingEvents, updateEvent
} from "../controllers/event-controller.js";

const router = Router();
router.get("/", getEvents);
router.get("/upcoming", getUpcomingEvents); // /:id'den önce
router.get("/:id", getEventById);
router.post("/", auth, createEvent);        // YENİ: auth
router.patch("/:id", auth, updateEvent);    // YENİ: auth
router.delete("/:id", auth, deleteEvent);   // YENİ: auth

export default router;