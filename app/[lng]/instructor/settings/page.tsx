import { Separator } from "@/components/ui/separator";
import Header from "@/components/shared/header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { auth } from "@clerk/nextjs";
import { getUserById } from "@/actions/user.action";
import Profile from "./_components/profile";
import Account from "./account";

async function Page() {
  const { userId } = auth();
  const userJSON = await getUserById(userId!);

  const user = JSON.parse(JSON.stringify(userJSON));

  return (
    <>
      <Header title="Settings" description="Manage your account settings" />
      <Separator className="my-3 bg-muted-foreground" />
      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="account">Account</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <Profile />
        </TabsContent>
        <TabsContent value="account">
          <Account {...user} />
        </TabsContent>
      </Tabs>
    </>
  );
}

export default Page;
