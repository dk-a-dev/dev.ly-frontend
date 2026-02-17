import { User } from 'lucide-react';

interface ProfileCardProps {
  user: {
    username: string;
    email: string;
  };
}

export default function ProfileCard({ user }: ProfileCardProps) {
  return (
    <section className="bg-theme-background p-6 rounded-xl border border-theme-bubble2 shadow-sm transition-all hover:shadow-md h-full">
      <div className="flex items-center gap-2 mb-4">
        <User className="w-5 h-5 text-theme-secondary" />
        <h2 className="text-xl font-semibold text-theme-foreground">Profile</h2>
      </div>
      <div className="space-y-3">
        <div className="flex justify-between items-center p-3 bg-theme-bubble1 rounded-lg">
          <span className="text-theme-secondary">Username</span>
          <span className="font-mono font-medium text-theme-foreground">{user.username}</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-theme-bubble1 rounded-lg">
          <span className="text-theme-secondary">Email</span>
          <span className="font-mono font-medium text-theme-foreground">{user.email}</span>
        </div>
      </div>
    </section>
  );
}
