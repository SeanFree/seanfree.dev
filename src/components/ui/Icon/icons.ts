import CodepenLogo from '@/assets/icons/codepen-logo.svg'
import KoFiSymbol from '~icons/app/kofi_symbol'
import ClasstabLogo from '@/assets/icons/classtab-logo.svg'
import FractoidLogo from '@/assets/icons/fractoid-logo.svg'
import SeanFreeLogo from '@/assets/icons/seanfree-logo.svg'
import TabberLogo from '@/assets/icons/tabber-logo.svg'
import CarbonArrowsHorizontal from '~icons/carbon/arrows-horizontal'
import CarbonAsleep from '~icons/carbon/asleep'
import CarbonAsterisk from '~icons/carbon/asterisk'
import CarbonArrowUpRight from '~icons/carbon/arrow-up-right'
import CarbonAwake from '~icons/carbon/awake'
import CarbonBeacon from '~icons/carbon/beacon'
import CarbonCenterToFit from '~icons/carbon/center-to-fit'
import CarbonCheckmark from '~icons/carbon/checkmark'
import CarbonCheckmarkOutline from '~icons/carbon/checkmark-outline'
import CarbonChevronDown from '~icons/carbon/chevron-down'
import CarbonChevronLeft from '~icons/carbon/chevron-left'
import CarbonChevronRight from '~icons/carbon/chevron-right'
import CarbonChevronUp from '~icons/carbon/chevron-up'
import CarbonCircleDash from '~icons/carbon/circle-dash'
import CarbonClose from '~icons/carbon/close'
import CarbonColorPalette from '~icons/carbon/color-palette'
import CarbonContrast from '~icons/carbon/contrast'
import CarbonCopy from '~icons/carbon/copy'
import CarbonDocumentAudio from '~icons/carbon/document-audio'
import CarbonDownload from '~icons/carbon/download'
import CarbonEqualizer from '~icons/carbon/equalizer'
import CarbonHelp from '~icons/carbon/help'
import CarbonInformation from '~icons/carbon/information'
import CarbonKeyboard from '~icons/carbon/keyboard'
import CarbonLaunch from '~icons/carbon/launch'
import CarbonLogoGithub from '~icons/carbon/logo-github'
import CarbonLogoinkedin from '~icons/carbon/logo-linkedin'
import CarbonEmailUser from '~icons/carbon/email-user'
import CarbonMaximize from '~icons/carbon/maximize'
import CarbonMeter from '~icons/carbon/meter'
import CarbonMicrophone from '~icons/carbon/microphone'
import CarbonMinimize from '~icons/carbon/minimize'
import CarbonMisuseOutline from '~icons/carbon/misuse-outline'
import CarbonNoImage from '~icons/carbon/no-image'
import CarbonOverflowMenuVertical from '~icons/carbon/overflow-menu-vertical'
import CarbonPauseFilled from '~icons/carbon/pause-filled'
import CarbonPlayFilledAlt from '~icons/carbon/play-filled-alt'
import CarbonPlaylist from '~icons/carbon/playlist'
import CarbonRecording from '~icons/carbon/recording'
import CarbonRepeat from '~icons/carbon/repeat'
import CarbonRepeatOne from '~icons/carbon/repeat-one'
import CarbonReset from '~icons/carbon/reset'
import CarbonSave from '~icons/carbon/save'
import CarbonSearch from '~icons/carbon/search'
import CarbonSettingsAdjust from '~icons/carbon/settings-adjust'
import CarbonShare from '~icons/carbon/share'
import CarbonShuffle from '~icons/carbon/shuffle'
import CarbonSkipBackFilled from '~icons/carbon/skip-back-filled'
import CarbonSkipForwardFilled from '~icons/carbon/skip-forward-filled'
import CarbonTrashCan from '~icons/carbon/trash-can'
import CarbonUpload from '~icons/carbon/upload'
import CarbonVideo from '~icons/carbon/video'
import CarbonView from '~icons/carbon/view'
import CarbonViewOff from '~icons/carbon/view-off'
import CarbonVolumeDown from '~icons/carbon/volume-down'
import CarbonVolumeMute from '~icons/carbon/volume-mute'
import CarbonVolumeUp from '~icons/carbon/volume-up'
import CarbonWarningAlt from '~icons/carbon/warning-alt'
import CarbonWaveform from '~icons/carbon/waveform'

export const icons = {
  classtab: ClasstabLogo,
  fractoid: FractoidLogo,
  seanfree: SeanFreeLogo,
  tabber: TabberLogo,
  addFile: CarbonDocumentAudio,
  arrowUpRight: CarbonArrowUpRight,
  asterisk: CarbonAsterisk,
  beacon: CarbonBeacon,
  caretDown: CarbonChevronDown,
  caretLeft: CarbonChevronLeft,
  caretRight: CarbonChevronRight,
  caretUp: CarbonChevronUp,
  check: CarbonCheckmark,
  checkCircle: CarbonCheckmarkOutline,
  close: CarbonClose,
  color: CarbonColorPalette,
  codepen: CodepenLogo,
  controls: CarbonSettingsAdjust,
  contrast: CarbonContrast,
  copy: CarbonCopy,
  dark: CarbonAsleep,
  delete: CarbonTrashCan,
  download: CarbonDownload,
  equalizer: CarbonEqualizer,
  email: CarbonEmailUser,
  error: CarbonMisuseOutline,
  externalLink: CarbonLaunch,
  fractal: CarbonWaveform,
  fullscreen: CarbonMaximize,
  fullscreenExit: CarbonMinimize,
  github: CarbonLogoGithub,
  linkedin: CarbonLogoinkedin,
  help: CarbonHelp,
  hide: CarbonViewOff,
  info: CarbonInformation,
  keyboard: CarbonKeyboard,
  kofi: KoFiSymbol,
  light: CarbonAwake,
  loading: CarbonCircleDash,
  microphone: CarbonMicrophone,
  missingArtwork: CarbonNoImage,
  more: CarbonOverflowMenuVertical,
  pause: CarbonPauseFilled,
  performance: CarbonMeter,
  play: CarbonPlayFilledAlt,
  playlist: CarbonPlaylist,
  randomize: CarbonArrowsHorizontal,
  recenter: CarbonCenterToFit,
  repeat: CarbonRepeat,
  repeatOne: CarbonRepeatOne,
  reset: CarbonReset,
  save: CarbonSave,
  scene: CarbonVideo,
  screenCapture: CarbonRecording,
  search: CarbonSearch,
  share: CarbonShare,
  show: CarbonView,
  shuffle: CarbonShuffle,
  skipNext: CarbonSkipForwardFilled,
  skipPrevious: CarbonSkipBackFilled,
  upload: CarbonUpload,
  volumeDown: CarbonVolumeDown,
  volumeMute: CarbonVolumeMute,
  volumeOff: CarbonVolumeMute,
  volumeUp: CarbonVolumeUp,
  warning: CarbonWarningAlt,
} as const

export type IconName = keyof typeof icons
