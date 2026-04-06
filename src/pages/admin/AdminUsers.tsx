import { useState } from "react";
import { Search, MoreHorizontal, Ban, Shield, Edit } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import TierBadge from "@/components/TierBadge";
import type { Tier } from "@/store/useAppStore";

interface MockUser {
  id: string;
  wallet: string;
  username: string;
  points: number;
  tier: Tier;
  status: "active" | "banned";
  joined: string;
}

const mockUsers: MockUser[] = [
  {
    id: "1",
    wallet: "0x1a2B...9f4E",
    username: "cryptoking",
    points: 15420,
    tier: "Diamond",
    status: "active",
    joined: "2024-01-12",
  },
  {
    id: "2",
    wallet: "0x3c4D...8e2A",
    username: "basemaxi",
    points: 12350,
    tier: "Diamond",
    status: "active",
    joined: "2024-01-15",
  },
  {
    id: "3",
    wallet: "0x5e6F...7d1B",
    username: "degenfarmer",
    points: 9870,
    tier: "Gold",
    status: "active",
    joined: "2024-02-01",
  },
  {
    id: "4",
    wallet: "0x7g8H...6c0D",
    username: "onchain_dev",
    points: 7230,
    tier: "Gold",
    status: "banned",
    joined: "2024-02-10",
  },
  {
    id: "5",
    wallet: "0x9i0J...5b9C",
    username: "nftcollector",
    points: 5100,
    tier: "Silver",
    status: "active",
    joined: "2024-02-18",
  },
  {
    id: "6",
    wallet: "0xAb1K...4a8E",
    username: "web3builder",
    points: 3450,
    tier: "Silver",
    status: "active",
    joined: "2024-03-01",
  },
  {
    id: "7",
    wallet: "0xCd2L...3z7F",
    username: "basedropper42",
    points: 2100,
    tier: "Bronze",
    status: "active",
    joined: "2024-03-05",
  },
  {
    id: "8",
    wallet: "0xEf3M...2y6G",
    username: "airdrophunter",
    points: 1500,
    tier: "Bronze",
    status: "active",
    joined: "2024-03-10",
  },
];

const AdminUsers = () => {
  const [search, setSearch] = useState("");
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const filtered = mockUsers.filter(
    (u) =>
      u.username.toLowerCase().includes(search.toLowerCase()) ||
      u.wallet.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="p-6 lg:p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-heading font-bold text-foreground">
          User Management
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          View, search, and manage platform users.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by username or wallet..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-card border-border"
          />
        </div>
        <Badge variant="secondary" className="text-xs">
          {filtered.length} users
        </Badge>
      </div>

      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/30">
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                  User
                </th>
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                  Wallet
                </th>
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                  Points
                </th>
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                  Tier
                </th>
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                  Status
                </th>
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                  Joined
                </th>
                <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-border/50 hover:bg-secondary/20 transition-colors"
                >
                  <td className="px-4 py-3 font-medium text-foreground">
                    @{user.username}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground font-mono text-xs">
                    {user.wallet}
                  </td>
                  <td className="px-4 py-3 text-foreground font-semibold">
                    {user.points.toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <TierBadge tier={user.tier} />
                  </td>
                  <td className="px-4 py-3">
                    <Badge
                      variant={
                        user.status === "active" ? "default" : "destructive"
                      }
                      className="text-[10px]"
                    >
                      {user.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">
                    {user.joined}
                  </td>
                  <td className="px-4 py-3 text-right relative">
                    <button
                      onClick={() =>
                        setOpenMenu(openMenu === user.id ? null : user.id)
                      }
                      className="p-1.5 rounded-lg hover:bg-secondary transition-colors"
                    >
                      <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                    </button>
                    {openMenu === user.id && (
                      <div className="absolute right-4 top-full mt-1 z-10 w-40 rounded-lg border border-border bg-card shadow-lg py-1">
                        <button className="flex items-center gap-2 w-full px-3 py-2 text-xs hover:bg-secondary transition-colors text-foreground">
                          <Edit className="w-3 h-3" /> Edit Points
                        </button>
                        <button className="flex items-center gap-2 w-full px-3 py-2 text-xs hover:bg-secondary transition-colors text-foreground">
                          <Shield className="w-3 h-3" /> Change Tier
                        </button>
                        <button className="flex items-center gap-2 w-full px-3 py-2 text-xs hover:bg-secondary transition-colors text-destructive">
                          <Ban className="w-3 h-3" />{" "}
                          {user.status === "active" ? "Ban User" : "Unban User"}
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
