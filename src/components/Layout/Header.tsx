import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Leaf, Shield, QrCode, Users } from "lucide-react";

interface HeaderProps {
  currentUser?: {
    name: string;
    role: string;
  };
  onAuthClick: () => void;
}

export const Header = ({ currentUser, onAuthClick }: HeaderProps) => {
  return (
    <header className="bg-card border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-opacity-95">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Leaf className="h-8 w-8 text-primary" />
              <Shield className="h-4 w-4 text-trust absolute -bottom-1 -right-1" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-foreground">AyurTrace</h1>
              <p className="text-sm text-muted-foreground">Botanical Blockchain Traceability</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <QrCode className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Trace Products</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Supply Chain</span>
            </div>
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-3">
            {currentUser ? (
              <div className="flex items-center space-x-3">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium text-foreground">{currentUser.name}</p>
                  <Badge variant="secondary" className="text-xs">
                    {currentUser.role}
                  </Badge>
                </div>
                <Button variant="outline" size="sm">
                  Logout
                </Button>
              </div>
            ) : (
              <Button onClick={onAuthClick} className="bg-gradient-primary text-primary-foreground">
                Sign In
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};