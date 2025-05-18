import VendorProfile from '../../components/profile/vendor-profile';

export const metadata = {
    title: 'Vendor Profile - MzZenn Bot Dashboard',
    description: 'View and update your vendor profile information',
};

export default function ProfilePage() {
    return (
        <div className="container">
            <VendorProfile />
        </div>
    );
}
