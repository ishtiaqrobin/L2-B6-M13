import { Router } from "express";
import { todoControllers } from "./todo.controller";

const router = Router();

router.post("/", todoControllers.createTodo);

router.get("/", todoControllers.getTodos);

router.get("/:id", todoControllers.getTodoById);

router.put("/:id", todoControllers.updateTodoById);

router.delete("/:id", todoControllers.deleteTodoById);

export const todoRoutes = router;
