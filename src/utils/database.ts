import Database from "@tauri-apps/plugin-sql";
import {
  User,
  UserInput,
  UpdateUserInput,
  LoginInput,
  Profile,
  ProfileInput,
  UpdateProfileInput,
} from "../types";
import bcrypt from "bcryptjs";

let db: Database | null = null;

export const initDatabase = async (): Promise<Database> => {
  if (!db) {
    db = await Database.load("sqlite:nutricores.db");
  }
  return db;
};

export const userApi = {
  async create(input: UserInput): Promise<User> {
    const database = await initDatabase();

    if (input.username.trim() === "") {
      throw new Error("Username tidak boleh kosong");
    }

    if (input.email.trim() === "") {
      throw new Error("Email tidak boleh kosong");
    }

    if (input.password.length < 8) {
      throw new Error("Password minimal 8 karakter");
    }

    const passwordHash = await bcrypt.hash(input.password, 10);

    const result = await database.execute(
      "INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3)",
      [input.username, input.email, passwordHash]
    );

    const users = await database.select<User[]>(
      "SELECT id, username, email, created_at, updated_at FROM users WHERE id = $1",
      [result.lastInsertId]
    );

    if (users.length === 0) {
      throw new Error("Gagal membuat user");
    }

    return users[0];
  },

  async getById(id: number): Promise<User> {
    const database = await initDatabase();
    const users = await database.select<User[]>(
      "SELECT id, username, email, created_at, updated_at FROM users WHERE id = $1",
      [id]
    );

    if (users.length === 0) {
      throw new Error("User tidak ditemukan");
    }

    return users[0];
  },

  async getAll(): Promise<User[]> {
    const database = await initDatabase();
    return await database.select<User[]>(
      "SELECT id, username, email, created_at, updated_at FROM users ORDER BY created_at DESC"
    );
  },

  async update(id: number, input: UpdateUserInput): Promise<User> {
    const database = await initDatabase();
    const existingUser = await this.getById(id);

    const username = input.username || existingUser.username;
    const email = input.email || existingUser.email;

    if (username.trim() === "") {
      throw new Error("Username tidak boleh kosong");
    }

    if (email.trim() === "") {
      throw new Error("Email tidak boleh kosong");
    }

    await database.execute(
      "UPDATE users SET username = $1, email = $2, updated_at = CURRENT_TIMESTAMP WHERE id = $3",
      [username, email, id]
    );

    return await this.getById(id);
  },

  async delete(id: number): Promise<void> {
    const database = await initDatabase();
    await this.getById(id);
    await database.execute("DELETE FROM users WHERE id = $1", [id]);
  },

  async login(input: LoginInput): Promise<User> {
    const database = await initDatabase();

    if (input.email.trim() === "") {
      throw new Error("Email tidak boleh kosong");
    }

    if (input.password === "") {
      throw new Error("Password tidak boleh kosong");
    }

    const users = await database.select<
      (User & { password_hash: string })[]
    >(
      "SELECT id, username, email, password_hash, created_at, updated_at FROM users WHERE email = $1",
      [input.email]
    );

    if (users.length === 0) {
      throw new Error("Email atau password salah");
    }

    const user = users[0];
    const isValid = await bcrypt.compare(input.password, user.password_hash);

    if (!isValid) {
      throw new Error("Email atau password salah");
    }

    const { password_hash, ...userWithoutPassword } = user;
    return userWithoutPassword;
  },
};

export const profileApi = {
  async create(input: ProfileInput): Promise<Profile> {
    const database = await initDatabase();

    const result = await database.execute(
      "INSERT INTO profiles (user_id, full_name, phone, address, postal_code, gender, date_of_birth) VALUES ($1, $2, $3, $4, $5, $6, $7)",
      [
        input.user_id,
        input.full_name || null,
        input.phone || null,
        input.address || null,
        input.postal_code || null,
        input.gender || null,
        input.date_of_birth || null,
      ]
    );

    const profiles = await database.select<Profile[]>(
      "SELECT id, user_id, full_name, phone, address, postal_code, gender, date_of_birth, created_at, updated_at FROM profiles WHERE id = $1",
      [result.lastInsertId]
    );

    if (profiles.length === 0) {
      throw new Error("Gagal membuat profile");
    }

    return profiles[0];
  },

  async getById(id: number): Promise<Profile> {
    const database = await initDatabase();
    const profiles = await database.select<Profile[]>(
      "SELECT id, user_id, full_name, phone, address, postal_code, gender, date_of_birth, created_at, updated_at FROM profiles WHERE id = $1",
      [id]
    );

    if (profiles.length === 0) {
      throw new Error("Profile tidak ditemukan");
    }

    return profiles[0];
  },

  async getByUserId(userId: number): Promise<Profile> {
    const database = await initDatabase();
    const profiles = await database.select<Profile[]>(
      "SELECT id, user_id, full_name, phone, address, postal_code, gender, date_of_birth, created_at, updated_at FROM profiles WHERE user_id = $1",
      [userId]
    );

    if (profiles.length === 0) {
      throw new Error("Profile tidak ditemukan");
    }

    return profiles[0];
  },

  async update(id: number, input: UpdateProfileInput): Promise<Profile> {
    const database = await initDatabase();
    const existingProfile = await this.getById(id);

    const fullName = input.full_name || existingProfile.full_name;
    const phone = input.phone || existingProfile.phone;
    const address = input.address || existingProfile.address;
    const postalCode = input.postal_code || existingProfile.postal_code;
    const gender = input.gender || existingProfile.gender;
    const dateOfBirth = input.date_of_birth || existingProfile.date_of_birth;

    await database.execute(
      "UPDATE profiles SET full_name = $1, phone = $2, address = $3, postal_code = $4, gender = $5, date_of_birth = $6, updated_at = CURRENT_TIMESTAMP WHERE id = $7",
      [fullName || null, phone || null, address || null, postalCode || null, gender || null, dateOfBirth || null, id]
    );

    return await this.getById(id);
  },

  async delete(id: number): Promise<void> {
    const database = await initDatabase();
    await this.getById(id);
    await database.execute("DELETE FROM profiles WHERE id = $1", [id]);
  },
};

export const handleDatabaseError = (error: unknown): string => {
  if (typeof error === "string") {
    return error;
  }

  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === "object" && error !== null) {
    if ("message" in error) {
      return String(error.message);
    }
  }

  return "Terjadi kesalahan yang tidak diketahui";
};
