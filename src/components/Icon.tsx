import {
  BsFiletypeDoc,
  BsFiletypeDocx,
  BsFiletypePdf,
  BsFiletypePpt,
  BsFiletypePptx,
  BsFiletypeTxt,
} from 'react-icons/bs'
import { CiBookmark, CiSettings } from 'react-icons/ci'
import { FaPlus } from 'react-icons/fa6'
import { GoArrowRight, GoQuestion, GoSidebarCollapse, GoSidebarExpand } from 'react-icons/go'
import { HiOutlineDotsVertical } from 'react-icons/hi'
import { IoIosAddCircleOutline, IoIosClose, IoIosSearch, IoMdArrowDropdown } from 'react-icons/io'
import { IoChevronDown, IoChevronUp, IoDocumentOutline } from 'react-icons/io5'
import { LuClipboardCheck, LuUser, LuUserCog } from 'react-icons/lu'
import { MdOutlineTask } from 'react-icons/md'
import { PiPath } from 'react-icons/pi'
import { RiFileUnknowLine, RiGraduationCapLine } from 'react-icons/ri'
import { TbArrowBackUp, TbFilterPlus, TbReportAnalytics } from 'react-icons/tb'
const Dashboard = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="icon icon-tabler icons-tabler-outline icon-tabler-layout-dashboard"
    {...props}
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M5 4h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1" />
    <path d="M5 16h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1" />
    <path d="M15 12h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1" />
    <path d="M15 4h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1" />
  </svg>
)

export const icon = {
  dashboard: Dashboard,
  roleManagement: LuUserCog,
  userManagement: LuUser,
  documentManagement: IoDocumentOutline,
  taskManagement: MdOutlineTask,
  moduleManagement: RiGraduationCapLine,
  pathManagement: PiPath,
  testManagement: LuClipboardCheck,
  faqManagement: GoQuestion,
  reportCenter: TbReportAnalytics,
  settings: CiSettings,
  addIcon: IoIosAddCircleOutline,
  rightArrow: GoArrowRight,
  bookmark: CiBookmark,
  search: IoIosSearch,
  filterPlus: TbFilterPlus,
  dropDown: IoMdArrowDropdown,
  actionIcon: HiOutlineDotsVertical,
  chevronUp: IoChevronUp,
  chevronDown: IoChevronDown,
  plusSign: FaPlus,
  closeSign: IoIosClose,
  collapseSidebar: GoSidebarExpand,
  expandSidebar: GoSidebarCollapse,
  pdfFile: BsFiletypePdf,
  docFile: BsFiletypeDoc,
  docxFile: BsFiletypeDocx,
  txtFile: BsFiletypeTxt,
  pptFile: BsFiletypePpt,
  pptxFile: BsFiletypePptx,
  unknownFile: RiFileUnknowLine,
  goBackIcon: TbArrowBackUp,
}
