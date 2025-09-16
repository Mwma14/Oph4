import { SidebarProvider } from "@/components/ui/sidebar";
import AdminSidebar from '../AdminSidebar';

export default function AdminSidebarExample() {
  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <div className="bg-background min-h-screen">
      <SidebarProvider style={style as React.CSSProperties}>
        <div className="flex h-screen w-full">
          <AdminSidebar
            onMenuClick={(menu) => console.log(`Admin menu clicked: ${menu}`)}
            onExitAdmin={() => console.log('Exit admin clicked')}
          />
          <div className="flex-1 p-6">
            <h1 className="text-2xl font-bold text-foreground">Admin Panel Content</h1>
            <p className="text-muted-foreground mt-2">
              Select a menu item from the sidebar to manage different aspects of the store.
            </p>
          </div>
        </div>
      </SidebarProvider>
    </div>
  );
}