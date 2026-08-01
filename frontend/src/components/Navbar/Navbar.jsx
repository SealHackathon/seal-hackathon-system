import { useNavigate } from 'react-router-dom'

import NotificationDropdown from './NotificationDropdown'
import UserMenuDropdown from './UserMenuDropdown'
import ThemeSwitcher from '../theme/ThemeSwitcher'
import Button from '../shared/Button'

import styles from './Navbar.module.css'

function Navbar({ isLoggedIn, user }) {
  const navigate = useNavigate()

  return (
    <div className={styles.wrapper}>
      <img
        className={styles.logo}
        src="/seal-hackathon-logo.svg"
        alt="SEAL Hackathon typography logo"
        onClick={() => navigate('/')}
        style={{ cursor: 'pointer' }}
      />

      <div className={styles.rightSection}>
        <div className={styles.rightSectionContent}>
          {/* Nút chọn giao diện Sáng / Tối / Hệ thống */}
          <ThemeSwitcher />

          {!isLoggedIn ? (
            <>
              <Button
                label="Đăng ký"
                variant="primary"
                color="green"
                onClick={() => navigate('/register')}
              />

              <Button
                label="Đăng nhập"
                variant="outline"
                onClick={() => navigate('/login')}
              />
            </>
          ) : (
            <>
              <NotificationDropdown />

              <UserMenuDropdown
                name={user?.name ?? ''}
                email={user?.email ?? ''}
                avatar={user?.avatar ?? null}
              />
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Navbar