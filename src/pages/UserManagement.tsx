import { useEffect, useState } from "react";
import { useAuth } from "../hooks";
import { UpdateUserInput, UserInput } from "../types";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Alert, AlertDescription } from "../components/ui/alert";
import { Spinner } from "../components/ui/spinner";
import {
  UserTable,
  UserFormDialog,
  DeleteUserDialog,
} from "../components/features/users";

export const UserManagement = () => {
  const {
    users,
    loading,
    error,
    addUser,
    getAllUsers,
    editUser,
    removeUser,
    clearAuthError,
  } = useAuth();

  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState<{
    id: number;
    username: string;
    email: string;
  } | null>(null);
  const [deleteUserId, setDeleteUserId] = useState<number | null>(null);

  useEffect(() => {
    getAllUsers();
  }, [getAllUsers]);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        clearAuthError();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, clearAuthError]);

  const handleSubmit = async (data: UserInput | UpdateUserInput) => {
    try {
      if (editingUser) {
        await editUser(editingUser.id, data as UpdateUserInput);
      } else {
        await addUser(data as UserInput);
      }

      setShowForm(false);
      setEditingUser(null);
      await getAllUsers();
    } catch (err) {
      console.error("Error:", err);
    }
  };

  const handleEdit = (userId: number) => {
    const user = users.find((u) => u.id === userId);
    if (user) {
      setEditingUser({
        id: user.id,
        username: user.username,
        email: user.email,
      });
      setShowForm(true);
    }
  };

  const handleDelete = async () => {
    if (deleteUserId) {
      try {
        await removeUser(deleteUserId);
        await getAllUsers();
        setDeleteUserId(null);
      } catch (err) {
        console.error("Error:", err);
      }
    }
  };

  const handleOpenChange = (open: boolean) => {
    setShowForm(open);
    if (!open) {
      setEditingUser(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Manajemen User</h1>
          <p className="text-muted-foreground">Kelola data pengguna sistem</p>
        </div>
        <Button onClick={() => setShowForm(true)}>Tambah User</Button>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Daftar User</CardTitle>
        </CardHeader>
        <CardContent>
          {loading && users.length === 0 ? (
            <div className="flex items-center justify-center py-8">
              <Spinner className="h-8 w-8" />
            </div>
          ) : users.length === 0 ? (
            <div className="py-8 text-center text-muted-foreground">
              Belum ada data user
            </div>
          ) : (
            <UserTable
              users={users}
              onEdit={handleEdit}
              onDelete={setDeleteUserId}
            />
          )}
        </CardContent>
      </Card>

      <UserFormDialog
        open={showForm}
        onOpenChange={handleOpenChange}
        onSubmit={handleSubmit}
        editingUser={editingUser}
        loading={loading}
      />

      <DeleteUserDialog
        open={deleteUserId !== null}
        onOpenChange={(open) => !open && setDeleteUserId(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
};
