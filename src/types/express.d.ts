import { User } from "../generated";
import * as express from 'express-serve-static-core';

declare module 'express-serve-static-core' {
    interface Request {
        user?: User;
    }
}