import {
    createContext,
    useContext,
    useState
} from "react";

import axiosClient from "./api/axiosClient";

const AuthContext = createContext(null);

const AUTH_STORAGE_KEYS = [
    "accessToken",
    "role",
    "teamRole",
    "userInfo",
    "expiredTime",
    "activeAccount",
    "userStatus",
    "completeProfileStep",
    "completeProfileStep1",
    "completeProfileStep2",
    "completeProfileStep3",
    "completeProfileStep4"
];

/**
 * Kiểm tra token hiện tại còn hạn hay không.
 */
function isTokenValid() {
    const token =
        localStorage.getItem("accessToken");

    const expiredTime =
        localStorage.getItem("expiredTime");

    if (!token || !expiredTime) {
        return false;
    }

    const parsedExpiredTime =
        Number(expiredTime);

    if (!Number.isFinite(parsedExpiredTime)) {
        return false;
    }

    return Date.now() < parsedExpiredTime;
}

/**
 * Xóa toàn bộ dữ liệu đăng nhập.
 */
function removeStoredAuth() {
    AUTH_STORAGE_KEYS.forEach((key) => {
        localStorage.removeItem(key);
    });
}

/**
 * Đọc thông tin người dùng từ localStorage.
 */
function readStoredUserInfo() {
    const stored =
        localStorage.getItem("userInfo");

    if (!stored) {
        return null;
    }

    try {
        return JSON.parse(stored);
    } catch (error) {
        console.error(
            "Không thể đọc userInfo:",
            error
        );

        localStorage.removeItem("userInfo");

        return null;
    }
}

/**
 * Tạo trạng thái đăng nhập ban đầu.
 *
 * Quy tắc:
 * - ADMIN không tự động khôi phục phiên.
 * - Khi frontend mở lại hoặc tải lại,
 *   ADMIN phải đăng nhập lại.
 * - USER và LECTURER vẫn được khôi phục
 *   phiên nếu token còn hạn.
 */
function createInitialSession() {
    const savedRole =
        localStorage.getItem("role");

    const tokenValid = isTokenValid();

    /*
     * Chỉ riêng ADMIN bị xóa phiên khi
     * frontend khởi động hoặc tải lại.
     */
    if (savedRole === "ADMIN") {
        removeStoredAuth();

        return {
            role: null,
            teamRole: null,
            activeAccount: null,
            userStatus: null,
            userInfo: null,
            isAuthenticated: false
        };
    }

    /*
     * USER hoặc LECTURER chỉ được khôi phục
     * khi token vẫn còn hạn.
     */
    if (!tokenValid) {
        return {
            role: null,
            teamRole: null,
            activeAccount: null,
            userStatus: null,
            userInfo: null,
            isAuthenticated: false
        };
    }

    return {
        role: savedRole,

        teamRole:
            localStorage.getItem("teamRole")
            ?? null,

        activeAccount:
            localStorage.getItem(
                "activeAccount"
            ) ?? null,

        userStatus:
            localStorage.getItem(
                "userStatus"
            ) ?? null,

        userInfo: readStoredUserInfo(),

        isAuthenticated: true
    };
}

export function AuthProvider({ children }) {
    const [initialSession] = useState(
        () => createInitialSession()
    );

    const [role, setRole] = useState(
        initialSession.role
    );

    const [teamRole, setTeamRole] = useState(
        initialSession.teamRole
    );

    const [
        activeAccount,
        setActiveAccount
    ] = useState(
        initialSession.activeAccount
    );

    const [
        userStatus,
        setUserStatus
    ] = useState(
        initialSession.userStatus
    );

    const [
        isAuthenticated,
        setIsAuthenticated
    ] = useState(
        initialSession.isAuthenticated
    );

    const [userInfo, setUserInfo] = useState(
        initialSession.userInfo
    );

    const [
        teamRoleLoading,
        setTeamRoleLoading
    ] = useState(false);

    /**
     * Cập nhật trạng thái tài khoản User.
     */
    const updateUserStatus = (newStatus) => {
        if (
            newStatus === null ||
            newStatus === undefined
        ) {
            localStorage.removeItem(
                "userStatus"
            );

            setUserStatus(null);

            return;
        }

        localStorage.setItem(
            "userStatus",
            newStatus
        );

        setUserStatus(newStatus);
    };

    /**
     * Cập nhật vai trò trong đội.
     */
    const updateTeamRole = (newRole) => {
        if (
            newRole === null ||
            newRole === undefined
        ) {
            localStorage.removeItem(
                "teamRole"
            );

            setTeamRole(null);

            return;
        }

        localStorage.setItem(
            "teamRole",
            newRole
        );

        setTeamRole(newRole);
    };

    /**
     * Lấy vai trò của User trong đội.
     */
    const fetchTeamRole = async () => {
        setTeamRoleLoading(true);

        try {
            const response =
                await axiosClient.get(
                    "/team/my-role"
                );

            console.log(response.data);

            localStorage.setItem(
                "teamRole",
                response.data
            );

            setTeamRole(response.data);
        } catch (error) {
            const fallback =
                error.response?.status === 404
                    ? "NO_TEAM"
                    : null;

            if (fallback) {
                localStorage.setItem(
                    "teamRole",
                    fallback
                );
            } else {
                localStorage.removeItem(
                    "teamRole"
                );
            }

            setTeamRole(fallback);
        } finally {
            setTeamRoleLoading(false);
        }
    };

    /**
     * Lấy trạng thái hồ sơ User.
     */
    const fetchUserStatus = async () => {
        try {
            const response =
                await axiosClient.get(
                    "/user/user-status"
                );

            console.log(response.data);

            updateUserStatus(
                response.data
            );
        } catch (error) {
            console.error(
                "Failed to fetch user status",
                error
            );
        }
    };

    /**
     * Lưu thông tin sau khi đăng nhập.
     */
    const login = (loginResponse) => {
        const token =
            loginResponse.token;

        const loginRole =
            loginResponse.role ?? null;

        const expiredDuration =
            Number(
                loginResponse.expiredTime
            );

        const expiredTime =
            Date.now() +
            (
                Number.isFinite(
                    expiredDuration
                )
                    ? expiredDuration
                    : 0
            );

        const responseTeamRole =
            loginResponse.teamRole;

        const resolvedTeamRole =
            responseTeamRole &&
            responseTeamRole !== ""
                ? responseTeamRole
                : "NO_TEAM";

        const info = {
            email:
                loginResponse.email,

            fullname:
                loginResponse.fullname
        };

        localStorage.setItem(
            "accessToken",
            token
        );

        localStorage.setItem(
            "role",
            loginRole
        );

        localStorage.setItem(
            "expiredTime",
            String(expiredTime)
        );

        localStorage.setItem(
            "teamRole",
            resolvedTeamRole
        );

        localStorage.setItem(
            "userInfo",
            JSON.stringify(info)
        );

        if (
            loginResponse.activeAccount !==
            null &&
            loginResponse.activeAccount !==
            undefined
        ) {
            localStorage.setItem(
                "activeAccount",
                loginResponse.activeAccount
            );
        } else {
            localStorage.removeItem(
                "activeAccount"
            );
        }

        if (
            loginResponse.status !== null &&
            loginResponse.status !== undefined
        ) {
            localStorage.setItem(
                "userStatus",
                loginResponse.status
            );
        } else {
            localStorage.removeItem(
                "userStatus"
            );
        }

        setRole(loginRole);

        setTeamRole(
            resolvedTeamRole
        );

        setUserInfo(info);

        setActiveAccount(
            loginResponse.activeAccount
            ?? null
        );

        setUserStatus(
            loginResponse.status
            ?? null
        );

        setIsAuthenticated(true);
    };

    /**
     * Xóa phiên đăng nhập.
     */
    const clearAuth = () => {
        removeStoredAuth();

        setRole(null);
        setTeamRole(null);
        setUserInfo(null);
        setActiveAccount(null);
        setUserStatus(null);
        setIsAuthenticated(false);
        setTeamRoleLoading(false);
    };

    const logout = clearAuth;

    return (
        <AuthContext.Provider
            value={{
                role,
                teamRole,
                teamRoleLoading,
                userInfo,
                userStatus,
                activeAccount,
                isAuthenticated,
                updateUserStatus,
                updateTeamRole,
                fetchTeamRole,
                fetchUserStatus,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context =
        useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth phải được sử dụng bên trong AuthProvider"
        );
    }

    return context;
}