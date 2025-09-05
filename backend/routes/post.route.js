import express from "express";
import protectRoute from "../middleware/protectRoute.js"
import { createPost, deletePost, likeUnlikePost, createComment, getAllPosts, getLikedPosts, getFollowingPosts, getUserPosts } from "../controllers/post.controller.js";

const router = express.Router();

router.get("/all", protectRoute, getAllPosts);
router.get("/following", protectRoute, getFollowingPosts);
router.get("/likes/:id", protectRoute, getLikedPosts); // give user id
router.get("/user/:username", protectRoute, getUserPosts); // give username
router.post("/create", protectRoute, createPost);
router.post("/like/:id", protectRoute, likeUnlikePost); // give post id
router.post("/comment/:id", protectRoute, createComment); // give post id
router.delete("/:id", protectRoute, deletePost); // give post id

export default router;