import type { CurrentUser } from "../types";
import AccessDenied from "../components/AccessDenied";

function withAuthorization<P extends object>(
    WrappedComponent: React.ComponentType<P &{ currentUser: CurrentUser }>,
    allowedRoles: Array<string>
) {
    return function AuthorizedComponent(props: P & { currentUser?: CurrentUser | null }) {
        const { currentUser } = props;
        if (!currentUser) return <AccessDenied />;
        const hasAccess = allowedRoles.some(role => currentUser.roles.includes(role));
        if (!hasAccess) return <AccessDenied />;
        return <WrappedComponent {...props} currentUser={currentUser} />;
    }
}


export default withAuthorization;