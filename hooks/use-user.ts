import { getUser } from "../actions/user.action";
import { useAuth } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { IUser } from "../app.types";

const useUser = () => {
  const [user, setUser] = useState<IUser | null>(null);

  const { userId } = useAuth();

  useEffect(() => {
    const getData = async () => {
      try {
        const data = await getUser(userId!);
        setUser(data);
      } catch (error) {
        setUser(null);
      }
    };

    userId && getData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { user };
};

export default useUser;
