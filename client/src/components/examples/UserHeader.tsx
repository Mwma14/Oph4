import UserHeader from '../UserHeader';

export default function UserHeaderExample() {
  return (
    <div className="bg-background min-h-screen">
      <UserHeader
        username="Tw"
        credits={99999.99}
        isAdmin={true}
        onProfileClick={() => console.log('Profile clicked')}
        onAdminClick={() => console.log('Admin panel clicked')}
        onContactClick={() => console.log('Contact admin clicked')}
        onLogoutClick={() => console.log('Logout clicked')}
      />
      <div className="p-4">
        <p className="text-muted-foreground">Main content area below header</p>
      </div>
    </div>
  );
}