import { useNavigate } from 'react-router-dom'
import {
  CalendarBlank,
  FileText,
  Flag,
  ImageSquare,
  ListChecks,
  MapPin,
  PencilSimple,
  Plus,
  Trophy,
  UsersThree,
} from '@phosphor-icons/react'

import CoordinatorLayout from '../../../layouts/CoordinatorLayout'
import MetaChip from '../../../components/coordinator/MetaChip'
import StatChip from '../../../components/coordinator/StatChip'
import TagList from '../../../components/coordinator/TagList'
import Button from '../../../components/shared/Button'
import SectionHeader from '../../../components/shared/SectionHeader'
import TimelineHorizontal from '../../../components/shared/TimelineHorizontal'
import TimelineVertical from '../../../components/shared/TimelineVertical'
import styles from './CoordinatorDashboard.module.css'

/*
 * Đây là ID mẫu.
 * Sau này nối API thì thay bằng ID sự kiện thật.
 */
const EVENT_ID = 1

const EVENT_DATA = {
  name: 'SEAL Hackathon Summer 2026',

  topic: 'AI Agents for Software Innovation',

  description:
    'SEAL Hackathon Summer 2026 là sự kiện mở đầu trong hệ thống SEAL – Software Engineering Agile League. Chủ đề mùa Summer 2026 là “AI Agents for Software Innovation”.',

  memberRange: '3 - 5 người / đội',

  location: 'Đại học FPT',

  prize: '16.5000.000 VNĐ',

  stats: [
    {
      value: '42/100',
      label: 'Đội thi',
    },
    {
      value: '268',
      label: 'Thí sinh',
    },
    {
      value: '4',
      label: 'Hạng mục',
    },
    {
      value: '2',
      label: 'Vòng',
    },
  ],

  tags: [
    'Trí tuệ nhân tạo',
    'Tự động hóa',
    'Phần mềm',
    'Đổi mới',
    'AI Agents',
  ],
}

const EVENT_MILESTONES = [
  {
    date: '08/07/2026',
    label: 'Mở cổng đăng kí',
    state: 'done',
  },
  {
    date: '20/07/2026',
    label: 'Đóng cổng đăng kí',
  },
  {
    date: '28/07/2026',
    label: 'Workshop Online',
  },
  {
    date: '30/07/2026',
    label: 'Vòng Sơ khảo',
  },
  {
    date: '31/07/2026',
    label: 'Vòng Chung kết',
  },
]

const ROUND_SCHEDULE = [
  {
    id: 1,
    title: 'Khai mạc',
    description: 'Phát biểu khai mạc từ BTC',
    date: new Date(2026, 6, 30, 8, 0),
    endDate: new Date(2026, 6, 30, 8, 30),
  },
  {
    id: 2,
    title: 'Thuyết trình vòng 1',
    description: 'Các team lần lượt trình bày',
    date: new Date(2026, 6, 30, 8, 30),
    endDate: new Date(2026, 6, 30, 12, 0),
  },
  {
    id: 3,
    title: 'Nghỉ trưa',
    date: new Date(2026, 6, 30, 12, 0),
    endDate: new Date(2026, 6, 30, 13, 0),
  },
  {
    id: 4,
    title: 'Chấm điểm',
    description: 'Giám khảo tổng hợp và chấm điểm',
    date: new Date(2026, 6, 30, 13, 0),
    endDate: new Date(2026, 6, 30, 17, 0),
  },
]

function CoordinatorDashboard() {
  const navigate = useNavigate()

  return (
    <CoordinatorLayout activePage="overview">
      <div className={styles.page}>
        {/* Header Sự kiện */}
        <div className={styles.headerRow}>
          <div className={styles.headerBar}>
            <SectionHeader
              icon={Flag}
              title={
                <span className={styles.headerTitle}>
                  <span>Sự kiện</span>

                  <span className={styles.liveBadge}>
                    <span className={styles.liveDot} />
                    Đang diễn ra
                  </span>
                </span>
              }
              level="h1"
            />
          </div>

          <Button
            label="Tạo sự kiện"
            labelSize={16}
            color="green"
            icon={Plus}
            iconSize={20}
            onClick={() =>
              navigate('/admin/coordinator/events/create')
            }
          />
        </div>

        {/* Card tổng quan sự kiện */}
        <section className={styles.eventCard}>
          {/* Cột trái */}
          <div className={styles.leftColumn}>
            <div className={styles.poster}>
              <ImageSquare
                size={46}
                weight="duotone"
              />

              <span>Ảnh sự kiện</span>
            </div>

            <div className={styles.statGrid}>
              {EVENT_DATA.stats.map((stat) => (
                <StatChip
                  key={stat.label}
                  value={stat.value}
                  label={stat.label}
                />
              ))}
            </div>

            <div className={styles.leftActions}>
              <Button
                className={styles.actionButton}
                label="Quản lí"
                labelSize={14}
                onClick={() =>
                  navigate(
                    `/admin/coordinator/events/${EVENT_ID}`,
                  )
                }
              />

              <Button
                className={styles.actionButton}
                label="Chỉnh sửa"
                labelSize={14}
                variant="outline"
                icon={PencilSimple}
                iconSize={17}
                onClick={() =>
                  navigate(
                    `/admin/coordinator/events/manage/${EVENT_ID}`,
                  )
                }
              />
            </div>
          </div>

          {/* Cột giữa */}
          <div className={styles.middleColumn}>
            <h1 className={styles.eventName}>
              {EVENT_DATA.name}
            </h1>

            <div className={styles.metaRow}>
              <MetaChip
                icon={
                  <UsersThree
                    size={26}
                    weight="fill"
                  />
                }
                label="Số lượng thành viên"
                value={EVENT_DATA.memberRange}
              />

              <MetaChip
                icon={
                  <MapPin
                    size={26}
                    weight="fill"
                  />
                }
                label="Địa điểm tổ chức"
                value={EVENT_DATA.location}
              />

              <MetaChip
                icon={
                  <Trophy
                    size={26}
                    weight="fill"
                  />
                }
                label="Tổng giá trị giải thưởng"
                value={EVENT_DATA.prize}
              />
            </div>

            <div className={styles.detailBlock}>
              <p className={styles.detailLine}>
                <strong>Chủ đề</strong>

                <span>{EVENT_DATA.topic}</span>
              </p>

              <div className={styles.description}>
                <strong>Giới thiệu</strong>

                <p>{EVENT_DATA.description}</p>
              </div>
            </div>

            <TagList
              tags={EVENT_DATA.tags}
              maxVisible={4}
            />

            <div className={styles.timelineSection}>
              <div className={styles.subHeading}>
                <CalendarBlank
                  size={18}
                  weight="fill"
                />

                <span>Timeline</span>
              </div>

              <TimelineHorizontal
                milestones={EVENT_MILESTONES}
                showToday={true}
              />
            </div>
          </div>

          {/* Cột phải */}
          <aside className={styles.rightColumn}>
            <div className={styles.roundTopRow}>
              <span className={styles.roundStatus}>
                Sắp diễn ra vòng 1 / 2
              </span>

              <span className={styles.countdownBadge}>
                Bắt đầu trong 12 ngày
              </span>
            </div>

            <h2 className={styles.roundName}>
              Vòng Sơ Khảo
            </h2>

            <div className={styles.roundInfo}>
              <p className={styles.submissionTitle}>
                Bài nộp
              </p>

              <div className={styles.roundInfoRow}>
                <span>Hạn nộp bài</span>

                <strong>
                  21:00 - 05/08/2026
                </strong>
              </div>

              <div className={styles.roundInfoRow}>
                <span>Tiêu chí chấm điểm</span>

                <span className={styles.rubricChip}>
                  <ListChecks
                    size={14}
                    weight="bold"
                  />

                  SEAL 2026
                </span>
              </div>

              <div className={styles.roundInfoRow}>
                <span>Số đã nộp</span>

                <strong
                  className={styles.submissionCount}
                >
                  0 / 100
                </strong>
              </div>

              <div className={styles.progressTrack}>
                <span />
              </div>
            </div>

            <div className={styles.scheduleSection}>
              <div className={styles.subHeading}>
                <FileText
                  size={18}
                  weight="fill"
                />

                <span>Lịch trình</span>
              </div>

              <div
                className={styles.scheduleScroll}
                data-lenis-prevent
              >
                <TimelineVertical
                  milestones={ROUND_SCHEDULE}
                  showToday={false}
                />
              </div>
            </div>
          </aside>
        </section>
      </div>
    </CoordinatorLayout>
  )
}

export default CoordinatorDashboard