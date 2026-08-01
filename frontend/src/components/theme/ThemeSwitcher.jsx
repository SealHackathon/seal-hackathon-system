import { useEffect, useRef, useState } from 'react'
import {
  CaretDown,
  Check,
  Desktop,
  Moon,
  Sun,
} from '@phosphor-icons/react'

import { useTheme } from '../../context/ThemeContext'
import styles from './ThemeSwitcher.module.css'

const themeOptions = [
  {
    value: 'light',
    label: 'Sáng',
    description: 'Luôn sử dụng giao diện sáng',
    Icon: Sun,
  },
  {
    value: 'dark',
    label: 'Tối',
    description: 'Luôn sử dụng giao diện tối',
    Icon: Moon,
  },
  {
    value: 'system',
    label: 'Hệ thống',
    description: 'Theo giao diện của thiết bị',
    Icon: Desktop,
  },
]

function ThemeSwitcher() {
  const { theme, resolvedTheme, setTheme } = useTheme()

  const [isOpen, setIsOpen] = useState(false)
  const wrapperRef = useRef(null)

  const selectedOption =
    themeOptions.find(
      (option) => option.value === theme,
    ) ?? themeOptions[2]

  const SelectedIcon = selectedOption.Icon

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target)
      ) {
        setIsOpen(false)
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener(
      'mousedown',
      handleClickOutside,
    )

    document.addEventListener(
      'keydown',
      handleEscape,
    )

    return () => {
      document.removeEventListener(
        'mousedown',
        handleClickOutside,
      )

      document.removeEventListener(
        'keydown',
        handleEscape,
      )
    }
  }, [])

  function handleSelect(newTheme) {
    setTheme(newTheme)
    setIsOpen(false)
  }

  return (
    <div
      className={styles.wrapper}
      ref={wrapperRef}
    >
      <button
        type="button"
        className={styles.trigger}
        onClick={() =>
          setIsOpen((current) => !current)
        }
        aria-label={`Giao diện ${selectedOption.label}`}
        aria-expanded={isOpen}
        title={`Giao diện: ${selectedOption.label}`}
      >
        <SelectedIcon
          size={23}
          weight={
            resolvedTheme === 'dark'
              ? 'fill'
              : 'bold'
          }
        />

        <CaretDown
          size={13}
          weight="bold"
          className={
            isOpen ? styles.caretOpen : ''
          }
        />
      </button>

      {isOpen && (
        <div className={styles.dropdown}>
          <p className={styles.title}>
            Giao diện
          </p>

          {themeOptions.map((option) => {
            const OptionIcon = option.Icon
            const isActive =
              theme === option.value

            return (
              <button
                key={option.value}
                type="button"
                className={`${styles.option} ${
                  isActive ? styles.active : ''
                }`}
                onClick={() =>
                  handleSelect(option.value)
                }
              >
                <span
                  className={styles.optionIcon}
                >
                  <OptionIcon
                    size={22}
                    weight={
                      isActive
                        ? 'fill'
                        : 'regular'
                    }
                  />
                </span>

                <span
                  className={
                    styles.optionContent
                  }
                >
                  <span
                    className={
                      styles.optionLabel
                    }
                  >
                    {option.label}
                  </span>

                  <span
                    className={
                      styles.optionDescription
                    }
                  >
                    {option.description}
                  </span>
                </span>

                {isActive && (
                  <Check
                    size={18}
                    weight="bold"
                    className={styles.check}
                  />
                )}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default ThemeSwitcher