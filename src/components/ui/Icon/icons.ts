import KoFiSymbol from '~icons/app/kofi_symbol'
import TdActivity from '~icons/tdesign/activity'
import TdAdjustment from '~icons/tdesign/adjustment'
import TdArrowRightUp from '~icons/tdesign/arrow-right-up'
import TdBrowse from '~icons/tdesign/browse'
import TdBrowseOff from '~icons/tdesign/browse-off'
import TdCamera from '~icons/tdesign/camera'
import TdCat from '~icons/tdesign/cat'
import TdCheck from '~icons/tdesign/check'
import TdCheckCircle from '~icons/tdesign/check-circle'
import TdChevronDown from '~icons/tdesign/chevron-down'
import TdChevronLeft from '~icons/tdesign/chevron-left'
import TdChevronRight from '~icons/tdesign/chevron-right'
import TdChevronUp from '~icons/tdesign/chevron-up'
import TdClose from '~icons/tdesign/close'
import TdContrast from '~icons/tdesign/contrast'
import TdControlPlatform from '~icons/tdesign/control-platform'
import TdCopy from '~icons/tdesign/copy'
import TdDashboard from '~icons/tdesign/dashboard'
import TdDelete from '~icons/tdesign/delete'
import TdDownload from '~icons/tdesign/download'
import TdErrorTriangle from '~icons/tdesign/error-triangle'
import TdFile from '~icons/tdesign/file-1'
import TdFilePdf from '~icons/tdesign/file-pdf'
import TdFullscreen from '~icons/tdesign/fullscreen'
import TdFullscreenExit from '~icons/tdesign/fullscreen-exit'
import TdHelpCircle from '~icons/tdesign/help-circle'
import TdImageOff from '~icons/tdesign/image-off'
import TdInfoCircle from '~icons/tdesign/info-circle'
import TdJump from '~icons/tdesign/jump'
import TdKeyboard from '~icons/tdesign/keyboard'
import TdLoading from '~icons/tdesign/loading'
import TdLogoCodepen from '~icons/tdesign/logo-codepen'
import TdLogoFigma from '~icons/tdesign/logo-figma'
import TdLogoGithub from '~icons/tdesign/logo-github'
import TdMail from '~icons/tdesign/mail'
import TdMenuUnfold from '~icons/tdesign/menu-unfold'
import TdMoon from '~icons/tdesign/moon'
import TdMore from '~icons/tdesign/more'
import TdPalette from '~icons/tdesign/palette'
import TdSave from '~icons/tdesign/save'
import TdSearch from '~icons/tdesign/search'
import TdShare from '~icons/tdesign/share'
import TdSunny from '~icons/tdesign/sunny'
import TdTerminalRectable from '~icons/tdesign/terminal-rectangle'
import TdUpload from '~icons/tdesign/upload'
import TdVideoCamera from '~icons/tdesign/video-camera'

import Asterisk from '@/assets/icons/asterisk.svg'
import ClasstabLogo from '@/assets/icons/classtab-logo.svg'
import FractoidLogo from '@/assets/icons/fractoid-logo.svg'
import LinkedinLogo from '@/assets/icons/linkedin-logo.svg'
import NpmLogo from '@/assets/icons/npm-logo.svg'
import SeanFreeLogo from '@/assets/icons/seanfree-logo.svg'
import TabberLogo from '@/assets/icons/tabber-logo.svg'
import WaypointLogo from '@/assets/icons/waypoint-logo.svg'

export const icons = {
  activity: TdActivity,
  arrowUpRight: TdArrowRightUp,
  asterisk: Asterisk,
  camera: TdCamera,
  caretDown: TdChevronDown,
  caretLeft: TdChevronLeft,
  caretRight: TdChevronRight,
  caretUp: TdChevronUp,
  cat: TdCat,
  check: TdCheck,
  checkCircle: TdCheckCircle,
  classtab: ClasstabLogo,
  close: TdClose,
  codepen: TdLogoCodepen,
  color: TdPalette,
  contrast: TdContrast,
  controlPlatform: TdControlPlatform,
  controls: TdAdjustment,
  copy: TdCopy,
  dark: TdMoon,
  delete: TdDelete,
  download: TdDownload,
  email: TdMail,
  externalLink: TdJump,
  figma: TdLogoFigma,
  file: TdFile,
  filePdf: TdFilePdf,
  fractoid: FractoidLogo,
  fullscreen: TdFullscreen,
  fullscreenExit: TdFullscreenExit,
  github: TdLogoGithub,
  help: TdHelpCircle,
  hide: TdBrowseOff,
  info: TdInfoCircle,
  keyboard: TdKeyboard,
  kofi: KoFiSymbol,
  light: TdSunny,
  linkedin: LinkedinLogo,
  loading: TdLoading,
  menuUnfold: TdMenuUnfold,
  missingArtwork: TdImageOff,
  more: TdMore,
  npm: NpmLogo,
  performance: TdDashboard,
  save: TdSave,
  scene: TdVideoCamera,
  seanfree: SeanFreeLogo,
  search: TdSearch,
  share: TdShare,
  show: TdBrowse,
  tabber: TabberLogo,
  terminalRectangle: TdTerminalRectable,
  upload: TdUpload,
  warning: TdErrorTriangle,
  waypoint: WaypointLogo,
} as const

export type IconName = keyof typeof icons
