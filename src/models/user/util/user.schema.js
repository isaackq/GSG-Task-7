"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateUserSchema = exports.userSchema = void 0;
var zod_1 = require("zod");
var Roles_enum_1 = require("../enums/Roles.enum");
exports.userSchema = zod_1.default.object({
    id: zod_1.default.string(),
    name: zod_1.default.string({ message: "name must be string" }),
    email: zod_1.default.string(),
    role: zod_1.default.enum(Roles_enum_1.RolesEnum),
    createdAt: zod_1.default.date(),
    updatedAt: zod_1.default.date(),
    password: zod_1.default.string().min(8), // hash value
}); //user schema matches User entity
exports.updateUserSchema = exports.userSchema.partial({
    name: true,
    email: true,
});
