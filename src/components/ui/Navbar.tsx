import logo from "@/assets/logo.png"; // Next.js/Vite alias
import { NavigationMenu, NavigationMenuItem, NavigationMenuList } from "@/components/ui/navigation-menu";

export function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-bg-black">
      <div className="flex items-center gap-4">
        {/* Your Logo Implementation */}
        <img 
          src={"./src/assets/logo.png"} 
          alt="Sonam Zangmo Logo" 
          className="h-10 w-auto hover:drop-shadow-[0_0_8px_#ff004f] transition-all cursor-pointer" 
        />
      </div>
      
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            {/* Your Menu Items */}
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </nav>
  );
}