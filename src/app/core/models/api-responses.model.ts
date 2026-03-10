import { UserRole } from "../auth/user.model";

export interface RegisterResponse {
  user: {
    id: string;
    email: string;
    name: string;
    role: UserRole;
  }
}
