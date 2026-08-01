import {
  useLocation,
  useNavigate,
} from 'react-router-dom'

import Navbar from '../components/Navbar/Navbar'
import CoordinatorSidebar from '../components/coordinator/CoordinatorSidebar'
import styles from './CoordinatorLayout.module.css'

function CoordinatorLayout({
  children,
  activePage: activePageProp,
  onNavigate,
}) {
  const navigate = useNavigate()
  const location = useLocation()

  /*
   * Tự động xác định mục sidebar
   * đang được chọn dựa vào URL.
   */
  let currentActive = 'events'

  if (
    location.pathname.includes('/overview')
  ) {
    currentActive = 'overview'
  } else if (
    location.pathname.includes('/rubrics')
  ) {
    currentActive = 'rubric'
  }

  const activePage =
    activePageProp ?? currentActive

  function handleNavigate(id) {
    if (onNavigate) {
      onNavigate(id)
      return
    }

    if (id === 'overview') {
      navigate(
        '/admin/coordinator/overview',
      )
    } else if (id === 'events') {
      navigate(
        '/admin/coordinator/events',
      )
    } else if (id === 'rubric') {
      navigate(
        '/admin/coordinator/rubrics',
      )
    }
  }

  const storedUserInfo =
    localStorage.getItem('userInfo')

  let userInfo = null

  try {
    userInfo = storedUserInfo
      ? JSON.parse(storedUserInfo)
      : null
  } catch {
    userInfo = null
  }

  return (
    <div className={styles.root}>
      <Navbar
        isLoggedIn={true}
        user={
          userInfo ?? {
            name: 'BTC',
            email: '',
            avatar: null,
          }
        }
      />

      <div className={styles.body}>
        <CoordinatorSidebar
          activePage={activePage}
          onNavigate={handleNavigate}
        />

        <main className={styles.content}>
          {children}
        </main>
      </div>
    </div>
  )
}

export default CoordinatorLayout