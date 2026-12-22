import * as React from "react";
import { useState } from "react";
import type { DateRange } from "react-day-picker";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis } from "recharts";
import {
  ChartCard,
  ChartContainer,
  ChartGrid,
  ChartLoadingOverlay,
  ChartSeriesToggle,
  ChartTooltip,
  ChartTooltipContent,
} from "./charts";
import { simpleLineConfig, simpleLineData } from "./components/Chart/chartStoryFixtures";
import { DatePicker, DateRangePanel, DateRangePicker, type DateRangeValue } from "./date-picker";
import { CountryFlag } from "./flags";
import type { AudioRecordButtonStatus } from "./index";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  AddCircleIcon,
  AddIcon,
  AIIcon,
  AISettingsIcon,
  AiButton,
  Alert,
  AlertIcon,
  AnimatedNumber,
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
  AudioRecordButton,
  AudioUpload,
  Autocomplete,
  Avatar,
  Badge,
  BankIcon,
  Banner,
  BellIcon,
  BellOffIcon,
  BoltIcon,
  BottomNavigation,
  BottomNavigationAction,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BulbIcon,
  Button,
  ButtonIconGroup,
  ButtonStack,
  CalendarIcon,
  CameraIcon,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  ChartIcon,
  ChatEmbed,
  ChatEmbedSkeleton,
  ChatEmbedUnavailable,
  ChatInput,
  ChatMessage,
  Checkbox,
  CheckCircleIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  Chip,
  ClockIcon,
  CloseIcon,
  CodeIcon,
  CoinIcon,
  CompassIcon,
  CopyIcon,
  Count,
  CreatorCard,
  CreatorCover,
  CreatorTile,
  CriticalBanner,
  CrossIcon,
  CrownIcon,
  CyclingText,
  Demographics,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DiamondIcon,
  DiscountIcon,
  Divider,
  DonateIcon,
  DoubleTickIcon,
  DownloadIcon,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuHeader,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuReorderGroup,
  DropdownMenuReorderItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  EditIcon,
  EmptyState,
  ErrorCircleIcon,
  ErrorIcon,
  ExpandIcon,
  EyeIcon,
  EyeSlashIcon,
  FacebookIcon,
  FanFollowerCount,
  FavouriteButton,
  FilterMenu,
  FilterSheet,
  FilterSheetCheckList,
  FlagIcon,
  FlameIcon,
  FolderIcon,
  ForwardIcon,
  GalleryIcon,
  GenderIcon,
  GifIcon,
  GiftIcon,
  GoogleColorIcon,
  GoogleIcon,
  HeartIcon,
  HelpIcon,
  HomeIcon,
  HourglassIcon,
  IconButton,
  ImageChoiceTile,
  ImageIcon,
  InboxIcon,
  InfoBox,
  InfoBoxContent,
  InfoBoxTrigger,
  InfoCircleIcon,
  InfoIcon,
  InlineEdit,
  InlineEmptyState,
  Link,
  LinkIcon,
  LiveStatus,
  Loader,
  LoadingStatus,
  LocationIcon,
  LockerIcon,
  LockerOffIcon,
  LockerOnIcon,
  Logo,
  LogoutIcon,
  LoveIcon,
  MediaPlayChip,
  MediaStatusIndicator,
  MegaphoneIcon,
  MenuCloseIcon,
  MenuIcon,
  MenuOpenIcon,
  MessageIcon,
  MicrophoneIcon,
  MinusIcon,
  MobileStepper,
  MoonIcon,
  MoreIcon,
  MoreVerticalIcon,
  NewMessageIcon,
  OpenIcon,
  OptionCarousel,
  PageSelector,
  Pagination,
  PasswordField,
  PauseIcon,
  PeopleIcon,
  PhoneIcon,
  PhoneOffIcon,
  Pill,
  PinIcon,
  PixelLoader,
  PlayIcon,
  PlusIcon,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
  PrivacyIcon,
  ProfileHeader,
  ProfileStatus,
  ProgrammingArrowIcon,
  ProgressBar,
  ProgressBarSteps,
  Radio,
  RadioGroup,
  RatingSummary,
  RefreshArrowIcon,
  RepeatIcon,
  Reply2Icon,
  ReplyIcon,
  ReverseIcon,
  ReviewCard,
  SearchField,
  SearchIcon,
  SegmentedControl,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SendIcon,
  SettingsIcon,
  ShareIcon,
  Skeleton,
  Slider,
  Snackbar,
  SpinnerIcon,
  StarIcon,
  Stepper,
  StepperStep,
  StopIcon,
  SubscribeButton,
  SuccessIcon,
  SunIcon,
  Support2Icon,
  SupportIcon,
  SwapIcon,
  Switch,
  SwitchButton,
  SwitchField,
  SwitchToggle,
  Table,
  TableBody,
  TableCard,
  TableCardPagination,
  TableCell,
  TableCellContent,
  TableCellGroup,
  TableHead,
  TableHeader,
  TableLineClamp,
  TableMediaThumbnail,
  TablePillProgressLayout,
  TableProgressTrack,
  TableRow,
  TableRowButton,
  TableRowLink,
  TableScrollArea,
  TableSortLabel,
  TableStackedText,
  TableStatusDot,
  TableToolbar,
  TableToolbarAction,
  TableToolbarButton,
  TableToolbarSearch,
  TableTruncatedText,
  Tabs,
  TabsContent,
  TabsList,
  TabsListSkeleton,
  TabsTrigger,
  Tag,
  TagIcon,
  TagPicker,
  type TagPickerOption,
  TaskIcon,
  TextArea,
  TextField,
  ThumbDownFilledIcon,
  ThumbDownIcon,
  ThumbUpFilledIcon,
  ThumbUpIcon,
  TickCircleIcon,
  TickCircleOffIcon,
  TickIcon,
  Toast,
  ToastProvider,
  ToastViewport,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  TrashBinIcon,
  TrendPill,
  TrophyIcon,
  UndoAlertPrompt,
  UploadIcon,
  UserCircleIcon,
  UserDisplayName,
  UserIcon,
  UserItem,
  UserItemTrailing,
  UsersIcon,
  VideoIcon,
  VipBadgeIcon,
  VoiceNote,
  WalletIcon,
  WarningIcon,
  WarningTriangleIcon,
  WifiOffIcon,
  WifiOnIcon,
  WrenchIcon,
  XIcon,
} from "./index";
import "./showcase.css";

const DATE_RANGE_PRESETS = [
  { id: "all", label: "All time" },
  { id: "today", label: "Today" },
  { id: "yesterday", label: "Yesterday" },
  { id: "7d", label: "Last 7 days" },
  { id: "30d", label: "Last 30 days" },
];

const DAY_FORMAT = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });

function triggerLabel(value: DateRangeValue) {
  if (value.type === "preset") {
    return value.presetId === "all"
      ? "Date"
      : (DATE_RANGE_PRESETS.find((p) => p.id === value.presetId)?.label ?? "Date");
  }
  const { from, to } = value.range;
  if (from.getTime() === to.getTime()) return DAY_FORMAT.format(from);
  const sameMonth = from.getMonth() === to.getMonth() && from.getFullYear() === to.getFullYear();
  return sameMonth
    ? `${from.getDate()}–${DAY_FORMAT.format(to)}`
    : `${DAY_FORMAT.format(from)} – ${DAY_FORMAT.format(to)}`;
}

function DatePickerShowcase() {
  const [dateRange, setDateRange] = useState<DateRangeValue>({ type: "preset", presetId: "all" });
  const [singleDate, setSingleDate] = useState<Date | undefined>(new Date(2026, 1, 15));
  const [singleRange, setSingleRange] = useState<DateRange | undefined>({
    from: new Date(2026, 1, 9),
    to: new Date(2026, 1, 19),
  });
  const [compactRange, setCompactRange] = useState<DateRange | undefined>({
    from: new Date(2026, 1, 9),
    to: new Date(2026, 1, 19),
  });
  const [cardlessRange, setCardlessRange] = useState<DateRange | undefined>();
  const [doubleDate, setDoubleDate] = useState<Date | undefined>(new Date(2026, 1, 15));
  const [doubleRange, setDoubleRange] = useState<DateRange | undefined>({
    from: new Date(2026, 1, 9),
    to: new Date(2026, 2, 4),
  });

  return (
    <div className="flex flex-wrap items-start gap-8">
      <DatePicker
        mode="single"
        defaultMonth={new Date(2026, 1)}
        selected={singleDate}
        onSelect={setSingleDate}
      />
      <DatePicker
        mode="range"
        defaultMonth={new Date(2026, 1)}
        selected={singleRange}
        onSelect={setSingleRange}
      />
      <DatePicker
        mode="single"
        variant="double"
        defaultMonth={new Date(2026, 1)}
        selected={doubleDate}
        onSelect={setDoubleDate}
      />
      <DatePicker
        mode="range"
        variant="double"
        defaultMonth={new Date(2026, 1)}
        selected={doubleRange}
        onSelect={setDoubleRange}
      />
      <DatePicker
        mode="range"
        size="32"
        defaultMonth={new Date(2026, 1)}
        selected={compactRange}
        onSelect={setCompactRange}
      />
      <div className="rounded-xl bg-surface-secondary p-4">
        <DatePicker
          mode="range"
          surface="none"
          showFooter={false}
          defaultMonth={new Date(2026, 1)}
          selected={cardlessRange}
          onSelect={setCardlessRange}
        />
      </div>
      <DateRangePanel
        aria-label="Date range"
        presets={DATE_RANGE_PRESETS}
        customRangeLabel="Custom range"
        value={dateRange}
        onValueChange={setDateRange}
      />
      <DateRangePicker
        aria-label="Date range"
        presets={DATE_RANGE_PRESETS}
        customRangeLabel="Custom range"
        value={dateRange}
        onValueChange={setDateRange}
      >
        <TableToolbarAction
          icon={<ChevronDownIcon />}
          active={!(dateRange.type === "preset" && dateRange.presetId === "all")}
        >
          {triggerLabel(dateRange)}
        </TableToolbarAction>
      </DateRangePicker>
    </div>
  );
}

function SliderShowcase() {
  const [controlled, setControlled] = useState([50]);

  return (
    <div className="flex max-w-md flex-col gap-6">
      <Slider defaultValue={[50]} label="Label" minLabel="Min Value" maxLabel="Max Value" />
      <Slider defaultValue={[40]} label="Volume" labelPosition="top" minLabel="0" maxLabel="100" />
      <Slider defaultValue={[40]} label="Volume" labelPosition="left" minLabel="0" maxLabel="100" />
      <Slider defaultValue={[25]} label="Brightness" showTooltip minLabel="0%" maxLabel="100%" />
      <Slider
        defaultValue={[50]}
        label="Price"
        showTooltip
        min={0}
        max={1000}
        step={10}
        formatTooltip={(value: number) => `$${value}`}
      />
      <Slider defaultValue={[20, 80]} label="Price Range" minLabel="$0" maxLabel="$1000" />
      <Slider defaultValue={[50]} aria-label="No labels slider" />
      <Slider defaultValue={[30]} aria-label="Intensity" minLabel="Low" maxLabel="High" />
      <Slider defaultValue={[50]} label="Disabled Slider" minLabel="Min" maxLabel="Max" disabled />
      <Slider
        defaultValue={[50]}
        label="Rating"
        min={0}
        max={100}
        step={25}
        minLabel="0"
        maxLabel="100"
        showTooltip
      />
      <Slider
        value={controlled}
        onValueChange={setControlled}
        label="Controlled"
        showTooltip
        minLabel="0"
        maxLabel="100"
      />
      <Slider defaultValue={[60]} label="Speed" labelPosition="left" />
    </div>
  );
}

function PaginationShowcase() {
  const [defaultPage, setDefaultPage] = useState(2);
  const [manyPage, setManyPage] = useState(10);
  const [dotsPage, setDotsPage] = useState(2);
  const [dotsFewPage, setDotsFewPage] = useState(3);

  return (
    <div className="flex flex-col gap-6">
      <Pagination totalPages={5} currentPage={defaultPage} onPageChange={setDefaultPage} />
      <Pagination totalPages={20} currentPage={manyPage} onPageChange={setManyPage} />
      <Pagination totalPages={1} currentPage={1} />
      <Pagination
        variant="dots"
        totalPages={15}
        currentPage={dotsPage}
        onPageChange={setDotsPage}
      />
      <Pagination
        variant="dots"
        totalPages={5}
        currentPage={dotsFewPage}
        onPageChange={setDotsFewPage}
      />
    </div>
  );
}

function TextFieldShowcase() {
  const [value, setValue] = useState("");
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };
  return (
    <div id="textfield" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Text Field</h2>
      <div className="flex max-w-sm flex-col gap-4 rounded-lg bg-surface-primary p-6">
        <TextField label="Elevated" placeholder="Placeholder" size="40" surface="elevated" />
        <TextField
          label="Elevated error"
          size="40"
          surface="elevated"
          error
          errorMessage="Error message"
          defaultValue="invalid"
        />
      </div>
      <TextField label="Size 48" placeholder="Placeholder" size="48" autoComplete="off" />
      <TextField label="Size 40" placeholder="Placeholder" size="40" autoComplete="off" />
      <TextField label="Size 32" placeholder="Placeholder" size="32" autoComplete="off" />
      <TextField
        label="With helper"
        placeholder="Placeholder"
        helperText="Helper text below"
        autoComplete="off"
      />
      <TextField placeholder="No label" aria-label="Search" autoComplete="off" />
      <TextField
        label="Validated"
        placeholder="Placeholder"
        validated
        defaultValue="user@example.com"
        autoComplete="off"
      />
      <TextField
        label="Validated with right icon"
        placeholder="Placeholder"
        validated
        rightIcon={<InfoCircleIcon />}
        defaultValue="user@example.com"
        autoComplete="off"
      />
      <TextField
        label="Left icon"
        leftIcon={<HomeIcon />}
        placeholder="Placeholder"
        autoComplete="off"
      />
      <TextField
        label="Right icon"
        rightIcon={<InfoCircleIcon />}
        placeholder="Placeholder"
        autoComplete="off"
      />
      <TextField
        label="Both icons"
        leftIcon={<HomeIcon />}
        rightIcon={<InfoCircleIcon />}
        placeholder="Placeholder"
        autoComplete="off"
      />
      <TextField label="Side label (prefix)" leftLabel="$" placeholder="0.00" autoComplete="off" />
      <TextField
        label="Side label (suffix)"
        rightLabel="USD"
        placeholder="0.00"
        autoComplete="off"
      />
      <TextField
        label="Side label (both)"
        leftLabel="$"
        rightLabel="/ month"
        defaultValue="9.99"
        autoComplete="off"
      />
      <TextField
        label="Error"
        placeholder="Placeholder"
        error
        errorMessage="Error message"
        autoComplete="off"
      />
      <TextField label="Error + helper" error helperText="Required field" autoComplete="off" />
      <TextField label="Disabled" placeholder="Placeholder" disabled autoComplete="off" />
      <TextField
        label="Disabled with value"
        defaultValue="Cannot edit"
        disabled
        autoComplete="off"
      />
      <TextField
        label="Controlled Input"
        fullWidth
        placeholder="Placeholder"
        value={value}
        onChange={handleChange}
        autoComplete="off"
      />
    </div>
  );
}

function PasswordFieldShowcase() {
  const [value, setValue] = useState("");
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };
  return (
    <div id="passwordfield" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Password Field</h2>
      <PasswordField label="Size 48" placeholder="Enter password" size="48" autoComplete="off" />
      <PasswordField label="Size 40" placeholder="Enter password" size="40" autoComplete="off" />
      <PasswordField label="Size 32" placeholder="Enter password" size="32" autoComplete="off" />
      <PasswordField
        label="With helper"
        placeholder="Enter password"
        helperText="Must be at least 8 characters"
        autoComplete="off"
      />
      <PasswordField placeholder="No label" autoComplete="off" />
      <PasswordField
        label="Validated"
        placeholder="Enter password"
        validated
        defaultValue="securepassword123"
        autoComplete="off"
        helperText="Validation icon appears after the eye icon"
      />
      <PasswordField
        label="Error"
        placeholder="Enter password"
        error
        errorMessage="Password is required"
        autoComplete="off"
      />
      <PasswordField label="Error + helper" error helperText="Required field" autoComplete="off" />
      <PasswordField label="Disabled" placeholder="Enter password" disabled autoComplete="off" />
      <PasswordField
        label="Disabled with value"
        defaultValue="secretpassword"
        disabled
        autoComplete="off"
      />
      <PasswordField
        label="Controlled Input"
        fullWidth
        placeholder="Enter password"
        value={value}
        onChange={handleChange}
        autoComplete="off"
      />
    </div>
  );
}

function TextAreaShowcase() {
  const [value, setValue] = useState("");
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value);
  };
  return (
    <div id="textarea" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Text Area</h2>
      <div className="flex max-w-2xl flex-col gap-4">
        <TextArea label="Size 48" placeholder="Enter description..." size="48" />
        <TextArea label="Size 40" placeholder="Enter description..." size="40" />
        <TextArea label="Size 32" placeholder="Enter description..." size="32" />
        <div className="flex flex-col rounded-md bg-surface-secondary focus-within:ring-1 focus-within:ring-border-primary focus-within:ring-inset">
          <TextArea
            variant="bare"
            size="40"
            aria-label="Bare"
            placeholder="Bare, inside a box the page draws..."
            minRows={4}
            maxRows={4}
          />
          <div className="flex justify-end p-4">
            <Button size="32">Generate</Button>
          </div>
        </div>
        <TextArea
          label="With helper"
          placeholder="Enter description..."
          helperText="Maximum 500 characters"
        />
        <TextArea placeholder="No label" aria-label="Description" />
        <TextArea
          label="Validated"
          placeholder="Enter description..."
          validated
          defaultValue="This input has been validated"
        />
        <TextArea
          label="With min rows"
          placeholder="Enter description..."
          minRows={5}
          helperText="Starts with 5 rows"
        />
        <TextArea
          label="With max rows"
          placeholder="Try typing many lines..."
          maxRows={6}
          helperText="Maximum 6 rows, scrolls after"
        />
        <TextArea
          label="Min and max rows"
          placeholder="Enter description..."
          minRows={3}
          maxRows={8}
          helperText="Starts with 3 rows, max 8 rows"
        />
        <TextArea
          label="With clear button"
          placeholder="Enter description..."
          showClearButton
          defaultValue="This text can be cleared"
        />
        <TextArea
          label="Error"
          placeholder="Enter description..."
          error
          errorMessage="Description is required"
        />
        <TextArea label="Error + helper" error helperText="Required field" />
        <TextArea label="Disabled" placeholder="Enter description..." disabled />
        <TextArea
          label="Disabled with value"
          defaultValue="This textarea is disabled and cannot be edited"
          disabled
        />
        <TextArea
          label="Controlled Input"
          fullWidth
          placeholder="Enter description..."
          value={value}
          onChange={handleChange}
          showClearButton
          onClear={() => setValue("")}
        />
      </div>
    </div>
  );
}

function ChatInputShowcase() {
  const [value, setValue] = useState("");
  const [model, setModel] = useState("fanvue-ai");
  const [chatAttachments, setChatAttachments] = useState<
    { id: string; src: string; ariaLabel: string }[]
  >([]);
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value);
  };

  return (
    <div id="chatinput" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Chat Input</h2>
      <div className="flex max-w-2xl flex-col gap-2">
        <p className="typography-body-small-14px-regular text-content-secondary">
          Chat Message, thinking variant
        </p>
        <ChatMessage variant="thinking" />
      </div>
      <div className="flex max-w-2xl flex-col gap-4">
        <ChatInput placeholder="Type a message..." name="chat-default" autoComplete="off" />
        <ChatInput
          placeholder="Min and max rows"
          minRows={3}
          maxRows={8}
          name="chat-rows"
          autoComplete="off"
        />
        <ChatInput placeholder="Disabled" disabled value="Cannot edit" onChange={() => {}} />
        <ChatInput placeholder="Loading" loading value="Sending…" onChange={() => {}} />
        <ChatInput
          placeholder="With file attach"
          showFileButton
          name="chat-file"
          autoComplete="off"
        />
        <ChatInput
          placeholder="With model selector"
          selectOptions={[
            {
              value: "fanvue-ai",
              label: "Fanvue AI",
              description: "Most capable for ambitious work",
              icon: <AIIcon className="size-4" />,
            },
            {
              value: "example",
              label: "Example",
              description: "Fastest for quick answers",
              icon: <BulbIcon className="size-4" />,
            },
          ]}
          selectValue={model}
          onSelectChange={setModel}
          name="chat-select"
          autoComplete="off"
        />
        <ChatInput
          placeholder="Selector disabled"
          selectOptions={[
            {
              value: "fanvue-ai",
              label: "Fanvue AI",
              description: "Most capable for ambitious work",
              icon: <AIIcon className="size-4" />,
            },
            {
              value: "example",
              label: "Example",
              description: "Fastest for quick answers",
              icon: <BulbIcon className="size-4" />,
            },
          ]}
          selectValue="fanvue-ai"
          selectDisabled
          name="chat-select-disabled"
          autoComplete="off"
        />
        <ChatInput
          placeholder="File + selector"
          showFileButton
          selectOptions={[
            {
              value: "fanvue-ai",
              label: "Fanvue AI",
              icon: <AIIcon className="size-4" />,
            },
            {
              value: "example",
              label: "Example",
              icon: <BulbIcon className="size-4" />,
            },
          ]}
          selectValue={model}
          onSelectChange={setModel}
          name="chat-full"
          autoComplete="off"
        />
        <ChatInput
          placeholder="Attachments inside input"
          showFileButton
          onFileClick={() =>
            setChatAttachments((prev) => [
              ...prev,
              {
                id: crypto.randomUUID(),
                src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=128&h=128&fit=crop",
                ariaLabel: "Attachment",
              },
            ])
          }
          attachments={chatAttachments}
          onAttachmentRemove={(id) =>
            setChatAttachments((prev) => prev.filter((item) => item.id !== id))
          }
          name="chat-attachments"
          autoComplete="off"
        />
        <ChatInput
          placeholder="Controlled"
          value={value}
          onChange={handleChange}
          onSubmit={() => setValue("")}
          name="chat-controlled"
          autoComplete="off"
        />
      </div>
    </div>
  );
}

function SearchFieldShowcase() {
  const [value, setValue] = useState("");
  const [debouncedValue, setDebouncedValue] = useState("");
  const [minCharsValue, setMinCharsValue] = useState("");
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };
  return (
    <div id="searchfield" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Search Field</h2>
      <SearchField label="Size 48" placeholder="Search..." size="48" autoComplete="off" />
      <SearchField label="Size 40" placeholder="Search..." size="40" autoComplete="off" />
      <SearchField label="Size 32" placeholder="Search..." size="32" autoComplete="off" />
      <SearchField
        label="With helper"
        placeholder="Search..."
        helperText="Type to search"
        autoComplete="off"
      />
      <SearchField placeholder="No label" autoComplete="off" />
      <SearchField
        label="With clear button"
        placeholder="Search..."
        value={value}
        onChange={handleChange}
        onClear={() => setValue("")}
        autoComplete="off"
      />
      <SearchField
        label="Error"
        placeholder="Search..."
        error
        errorMessage="No results found"
        autoComplete="off"
      />
      <SearchField label="Disabled" placeholder="Search..." disabled autoComplete="off" />
      <SearchField
        label="Disabled with value"
        defaultValue="Cannot edit"
        disabled
        autoComplete="off"
      />
      <SearchField
        label="Debounced (300ms)"
        placeholder="Type and wait..."
        value={debouncedValue}
        onChange={(e) => setDebouncedValue(e.target.value)}
        onClear={() => setDebouncedValue("")}
        debounceMs={300}
        helperText={`Debounced value: "${debouncedValue}"`}
        autoComplete="off"
      />
      <SearchField
        label="Min 3 characters"
        placeholder="Type at least 3 chars..."
        value={minCharsValue}
        onChange={(e) => setMinCharsValue(e.target.value)}
        onClear={() => setMinCharsValue("")}
        minChars={3}
        helperText={`Value (fires after 3 chars): "${minCharsValue}"`}
        autoComplete="off"
      />
    </div>
  );
}

function ToastDemo() {
  // Toast state management
  const [toasts, setToasts] = useState({
    info: false,
    warning: false,
    success: false,
    error: false,
    withAction: false,
    noClose: false,
    titleOnly: false,
    longContent: false,
    messageToast: false,
  });

  const showToast = (type: keyof typeof toasts) => {
    setToasts((prev) => ({ ...prev, [type]: true }));
  };

  const hideToast = (type: keyof typeof toasts) => {
    setToasts((prev) => ({ ...prev, [type]: false }));
  };

  return (
    <div id="toast" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Toast</h2>
      <div className="space-y-4">
        <div className="flex flex-wrap gap-3">
          <Button variant="primary" size="40" onClick={() => showToast("info")}>
            Show Info Toast
          </Button>
          <Button variant="primary" size="40" onClick={() => showToast("warning")}>
            Show Warning Toast
          </Button>
          <Button variant="primary" size="40" onClick={() => showToast("success")}>
            Show Success Toast
          </Button>
          <Button variant="primary" size="40" onClick={() => showToast("error")}>
            Show Error Toast
          </Button>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" size="40" onClick={() => showToast("withAction")}>
            With Action Button
          </Button>
          <Button variant="secondary" size="40" onClick={() => showToast("noClose")}>
            No Close Button
          </Button>
          <Button variant="secondary" size="40" onClick={() => showToast("titleOnly")}>
            Title Only
          </Button>
          <Button variant="secondary" size="40" onClick={() => showToast("longContent")}>
            Long Content
          </Button>
          <Button variant="secondary" size="40" onClick={() => showToast("messageToast")}>
            Message Toast
          </Button>
        </div>
      </div>
      <Toast
        variant="info"
        title="Information"
        description="This is an informational message"
        open={toasts.info}
        onOpenChange={(open: boolean) => !open && hideToast("info")}
      />
      <Toast
        variant="warning"
        title="Warning"
        description="This is a warning message"
        open={toasts.warning}
        onOpenChange={(open: boolean) => !open && hideToast("warning")}
      />
      <Toast
        variant="success"
        title="Success"
        description="Operation completed successfully"
        open={toasts.success}
        onOpenChange={(open: boolean) => !open && hideToast("success")}
      />
      <Toast
        variant="error"
        title="Error"
        description="An error occurred while processing your request"
        open={toasts.error}
        onOpenChange={(open: boolean) => !open && hideToast("error")}
      />
      <Toast
        variant="info"
        title="Update available"
        description="A new version is available"
        onActionClick={() => hideToast("withAction")}
        actionLabel="Update"
        open={toasts.withAction}
        onOpenChange={(open: boolean) => !open && hideToast("withAction")}
      />
      <Toast
        variant="success"
        title="Success"
        description="Operation completed"
        showClose={false}
        open={toasts.noClose}
        onOpenChange={(open: boolean) => !open && hideToast("noClose")}
        duration={3000}
      />
      <Toast
        variant="info"
        title="Title Only Toast"
        open={toasts.titleOnly}
        onOpenChange={(open: boolean) => !open && hideToast("titleOnly")}
      />
      <Toast
        variant="warning"
        title="Warning: Important Information"
        description="This is a longer message that demonstrates how the toast component handles multiple lines of text and maintains its layout with proper spacing and readability."
        open={toasts.longContent}
        onOpenChange={(open: boolean) => !open && hideToast("longContent")}
      />
      <Toast
        variant="messageToast"
        title="New message"
        description="Hey! Just wanted to check in and see how things are going."
        avatarSrc="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?w=128&h=128&fit=crop"
        avatarFallback="JD"
        open={toasts.messageToast}
        onOpenChange={(open: boolean) => !open && hideToast("messageToast")}
      />
      <ToastViewport />
    </div>
  );
}

function UndoAlertPromptDemo() {
  const [open, setOpen] = useState({ positive: false, removed: false });
  const [lastUndo, setLastUndo] = useState("");

  return (
    <div id="undoalertprompt" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Undo Alert Prompt</h2>
      <div className="flex flex-wrap gap-3">
        <Button
          variant="primary"
          size="40"
          onClick={() => setOpen((prev) => ({ ...prev, positive: true }))}
        >
          Move Template
        </Button>
        <Button
          variant="primary"
          size="40"
          onClick={() => setOpen((prev) => ({ ...prev, removed: true }))}
        >
          Delete Folder
        </Button>
      </div>
      {lastUndo && <p className="typography-body-small-14px-regular">Undid: {lastUndo}</p>}
      <UndoAlertPrompt
        type="positive"
        title="Template Moved"
        onUndo={() => setLastUndo("Template Moved")}
        open={open.positive}
        onOpenChange={(value: boolean) => setOpen((prev) => ({ ...prev, positive: value }))}
      />
      <UndoAlertPrompt
        type="removed"
        title="Folder Deleted"
        onUndo={() => setLastUndo("Folder Deleted")}
        open={open.removed}
        onOpenChange={(value: boolean) => setOpen((prev) => ({ ...prev, removed: value }))}
      />
    </div>
  );
}

function MediaPlayChipDemo() {
  return (
    <div id="mediaplaychip" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Media Play Chip</h2>
      <div className="flex flex-wrap items-center gap-4">
        {[42, undefined].map((duration) => (
          <div
            key={duration ?? "icon-only"}
            className="relative h-40 w-72 overflow-hidden rounded-sm bg-neutral-800"
          >
            <MediaPlayChip
              duration={duration}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function SegmentedControlDemo() {
  const [range, setRange] = useState("30");
  return (
    <div id="segmentedcontrol" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Segmented Control</h2>
      <div className="flex flex-wrap items-center gap-2">
        <SegmentedControl
          appearance="squared"
          options={[
            { label: "7 days", value: "7" },
            { label: "30 days", value: "30" },
            { label: "90 days", value: "90" },
          ]}
          value={range}
          onChange={setRange}
          aria-label="Date range"
        />
        <Button variant="secondary" size="32">
          Edit
        </Button>
      </div>
    </div>
  );
}

function MediaStatusIndicatorDemo() {
  return (
    <div id="mediastatusindicator" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Media Status Indicator</h2>
      <div className="flex flex-wrap items-center gap-4">
        <MediaStatusIndicator status="default" />
        <MediaStatusIndicator status="removed" />
        <MediaStatusIndicator status="sensitive" />
      </div>
      <div className="relative size-40 overflow-hidden rounded-lg bg-neutral-800">
        <div className="absolute top-2 right-2">
          <MediaStatusIndicator status="sensitive" />
        </div>
      </div>
    </div>
  );
}

function LogoDemo() {
  return (
    <div id="logo" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Logo</h2>
      <div className="flex flex-wrap items-start gap-8">
        <Logo variant="full" color="fullColour" />
        <Logo variant="icon" color="fullColour" />
        <Logo variant="portrait" color="fullColour" />
        <Logo variant="wordmark" color="fullColour" />
        <Logo variant="full" color="decolour" />
        <Logo variant="icon" color="decolour" />
        <Logo variant="portrait" color="decolour" />
        <Logo variant="wordmark" color="decolour" />
      </div>
      <div className="flex flex-wrap items-end gap-12 pb-12">
        <Logo variant="3d" size="24" aria-label="Fanvue" />
        <Logo variant="3d" size="32" aria-label="Fanvue" />
        <Logo variant="3d" size="48" aria-label="Fanvue" />
        <Logo variant="3d" size="64" aria-label="Fanvue" />
        <Logo variant="3d" size="80" aria-label="Fanvue" />
      </div>
      <div className="rounded-xs bg-[#ffffff] p-4">
        <div className="flex flex-wrap items-start gap-8">
          <Logo variant="full" color="blackAlways" />
          <Logo variant="icon" color="blackAlways" />
          <Logo variant="portrait" color="blackAlways" />
          <Logo variant="wordmark" color="blackAlways" />
        </div>
      </div>
      <div className="rounded-xs bg-[#151515] p-4">
        <div className="flex flex-wrap items-start gap-8">
          <Logo variant="full" color="whiteAlways" />
          <Logo variant="icon" color="whiteAlways" />
          <Logo variant="portrait" color="whiteAlways" />
          <Logo variant="wordmark" color="whiteAlways" />
        </div>
      </div>
    </div>
  );
}

function IconsDemo() {
  const allIcons = [
    ["Add", AddIcon],
    ["AddCircle", AddCircleIcon],
    ["AI", AIIcon],
    ["AISettings", AISettingsIcon],
    ["Alert", AlertIcon],
    ["ArrowDown", ArrowDownIcon],
    ["ArrowLeft", ArrowLeftIcon],
    ["ArrowRight", ArrowRightIcon],
    ["ArrowUp", ArrowUpIcon],
    ["ArrowUpRight", ArrowUpRightIcon],
    ["Bank", BankIcon],
    ["Bell", BellIcon],
    ["BellOff", BellOffIcon],
    ["Bolt", BoltIcon],
    ["Bulb", BulbIcon],
    ["Calendar", CalendarIcon],
    ["Camera", CameraIcon],
    ["Chart", ChartIcon],
    ["CheckCircle", CheckCircleIcon],
    ["Check", CheckIcon],
    ["ChevronDown", ChevronDownIcon],
    ["ChevronLeft", ChevronLeftIcon],
    ["ChevronRight", ChevronRightIcon],
    ["ChevronUp", ChevronUpIcon],
    ["Clock", ClockIcon],
    ["Close", CloseIcon],
    ["Code", CodeIcon],
    ["Coin", CoinIcon],
    ["Compass", CompassIcon],
    ["Copy", CopyIcon],
    ["Cross", CrossIcon],
    ["Crown", CrownIcon],
    ["Diamond", DiamondIcon],
    ["Discount", DiscountIcon],
    ["Donate", DonateIcon],
    ["DoubleTick", DoubleTickIcon],
    ["Download", DownloadIcon],
    ["Edit", EditIcon],
    ["ErrorCircle", ErrorCircleIcon],
    ["Error", ErrorIcon],
    ["Expand", ExpandIcon],
    ["Eye", EyeIcon],
    ["EyeSlash", EyeSlashIcon],
    ["Facebook", FacebookIcon],
    ["Flag", FlagIcon],
    ["Flame", FlameIcon],
    ["Folder", FolderIcon],
    ["Forward", ForwardIcon],
    ["Gallery", GalleryIcon],
    ["Gender", GenderIcon],
    ["Google", GoogleIcon],
    ["GoogleColor", GoogleColorIcon],
    ["Gif", GifIcon],
    ["Gift", GiftIcon],
    ["Help", HelpIcon],
    ["Home", HomeIcon],
    ["Hourglass", HourglassIcon],
    ["Image", ImageIcon],
    ["Inbox", InboxIcon],
    ["InfoCircle", InfoCircleIcon],
    ["Info", InfoIcon],
    ["Link", LinkIcon],
    ["Location", LocationIcon],
    ["LockerOff", LockerOffIcon],
    ["LockerOn", LockerOnIcon],
    ["Logout", LogoutIcon],
    ["Love", LoveIcon],
    ["Megaphone", MegaphoneIcon],
    ["MenuClose", MenuCloseIcon],
    ["Menu", MenuIcon],
    ["MenuOpen", MenuOpenIcon],
    ["Message", MessageIcon],
    ["Microphone", MicrophoneIcon],
    ["Minus", MinusIcon],
    ["Moon", MoonIcon],
    ["More", MoreIcon],
    ["MoreVertical", MoreVerticalIcon],
    ["NewMessage", NewMessageIcon],
    ["Open", OpenIcon],
    ["Pause", PauseIcon],
    ["People", PeopleIcon],
    ["Phone", PhoneIcon],
    ["PhoneOff", PhoneOffIcon],
    ["Pin", PinIcon],
    ["Play", PlayIcon],
    ["Plus", PlusIcon],
    ["Privacy", PrivacyIcon],
    ["ProgrammingArrow", ProgrammingArrowIcon],
    ["RefreshArrow", RefreshArrowIcon],
    ["Repeat", RepeatIcon],
    ["Reply2", Reply2Icon],
    ["Reply", ReplyIcon],
    ["Reverse", ReverseIcon],
    ["Search", SearchIcon],
    ["Send", SendIcon],
    ["Settings", SettingsIcon],
    ["Share", ShareIcon],
    ["Spinner", SpinnerIcon],
    ["Star", StarIcon],
    ["Stop", StopIcon],
    ["Success", SuccessIcon],
    ["Sun", SunIcon],
    ["Support2", Support2Icon],
    ["Support", SupportIcon],
    ["Swap", SwapIcon],
    ["Tag", TagIcon],
    ["Task", TaskIcon],
    ["TickCircle", TickCircleIcon],
    ["TickCircleOff", TickCircleOffIcon],
    ["Tick", TickIcon],
    ["TrashBin", TrashBinIcon],
    ["Trophy", TrophyIcon],
    ["ThumbDownFilled", ThumbDownFilledIcon],
    ["ThumbDown", ThumbDownIcon],
    ["ThumbUpFilled", ThumbUpFilledIcon],
    ["ThumbUp", ThumbUpIcon],
    ["Upload", UploadIcon],
    ["UserCircle", UserCircleIcon],
    ["User", UserIcon],
    ["Users", UsersIcon],
    ["Video", VideoIcon],
    ["VipBadge", VipBadgeIcon],
    ["Wallet", WalletIcon],
    ["Warning", WarningIcon],
    ["WarningTriangle", WarningTriangleIcon],
    ["WifiOff", WifiOffIcon],
    ["WifiOn", WifiOnIcon],
    ["Wrench", WrenchIcon],
    ["X", XIcon],
  ] as const;

  return (
    <div id="icons" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Icons</h2>
      <div className="space-y-6">
        <div className="flex flex-wrap items-end gap-6">
          {allIcons.map(([name, Icon]) => (
            <div key={name} className="flex flex-col items-center gap-2">
              <Icon className="size-6" />
              <span className="text-[10px] text-content-secondary leading-tight">{name}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-end gap-6 rounded-xs bg-[#ffffff] p-4 text-[#151515]">
          {allIcons.map(([name, Icon]) => (
            <div key={name} className="flex flex-col items-center gap-2">
              <Icon className="size-6" />
              <span className="text-[10px] leading-tight">{name}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-end gap-6 rounded-xs bg-[#151515] p-4 text-[#ffffff]">
          {allIcons.map(([name, Icon]) => (
            <div key={name} className="flex flex-col items-center gap-2">
              <Icon className="size-6" />
              <span className="text-[10px] leading-tight">{name}</span>
            </div>
          ))}
        </div>

        {/* Sizes */}
        <div className="flex flex-wrap items-end gap-8">
          <div className="flex flex-col items-center gap-1">
            <HomeIcon className="size-4" />
            <span className="text-[10px] text-content-secondary">16px</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <HomeIcon />
            <span className="text-[10px] text-content-secondary">20px</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <HomeIcon className="size-6" />
            <span className="text-[10px] text-content-secondary">24px</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <HomeIcon className="size-8" />
            <span className="text-[10px] text-content-secondary">32px</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <HomeIcon className="size-10" />
            <span className="text-[10px] text-content-secondary">40px</span>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="typography-body-2-semibold">Prop-based API (size + filled)</h3>
          <div className="flex flex-wrap items-center gap-8">
            <div className="flex flex-col items-center gap-2">
              <HeartIcon size={16} />
              <HeartIcon size={24} />
              <HeartIcon size={32} />
              <span className="text-[10px] text-content-secondary">size 16/24/32 outlined</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <HeartIcon size={16} filled />
              <HeartIcon size={24} filled />
              <HeartIcon size={32} filled />
              <span className="text-[10px] text-content-secondary">size 16/24/32 filled</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <BellIcon size={24} />
              <BellIcon size={24} filled />
              <span className="text-[10px] text-content-secondary">
                {"<BellIcon size={24} filled />"}
              </span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <AddIcon size={24} />
              <AddIcon size={24} filled />
              <span className="text-[10px] text-content-secondary">
                no filled artwork — both render outlined
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TypographyDemo() {
  const boldTokens = [
    {
      name: "Heading Xl",
      className: "typography-header-heading-xl",
      sample: "Heading XL",
    },
    {
      name: "Heading Lg",
      className: "typography-header-heading-lg",
      sample: "Heading Lg",
    },
    {
      name: "Heading Md",
      className: "typography-header-heading-md",
      sample: "Heading Md",
    },
    {
      name: "Heading Sm",
      className: "typography-header-heading-sm",
      sample: "Heading Sm",
    },
    {
      name: "Heading Xs",
      className: "typography-header-heading-xs",
      sample: "Heading Xs",
    },
  ];

  const semiboldTokens = [
    {
      name: "Body Lg",
      className: "typography-body-default-16px-semibold",
      sample: "Body text with semibold weight for strong emphasis.",
    },
    {
      name: "Body Md",
      className: "typography-body-small-14px-semibold",
      sample: "Smaller body text with semibold weight.",
    },
    {
      name: "Body Sm",
      className: "typography-description-12px-semibold",
      sample: "Semibold caption for labels and emphasis.",
    },
    {
      name: "Link Lg",
      className: "typography-links-link-lg",
      sample: "Large link text",
    },
    {
      name: "Link Md",
      className: "typography-links-link-md",
      sample: "Medium link text",
    },
    {
      name: "Link Xs",
      className: "typography-links-link-xs",
      sample: "Extra small link text",
    },
    {
      name: "Badge",
      className: "typography-badge-badgecaps",
      sample: "Badge Label",
    },
  ];

  const regularTokens = [
    {
      name: "Body Lg",
      className: "typography-body-default-16px-regular",
      sample: "Body text at the standard reading size for paragraphs and content.",
    },
    {
      name: "Body Md",
      className: "typography-body-small-14px-regular",
      sample: "Smaller body text for secondary content and descriptions.",
    },
    {
      name: "Body Sm",
      className: "typography-description-12px-regular",
      sample: "Caption text for annotations and helper text.",
    },
  ];

  return (
    <div id="typography" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Typography</h2>
      <p className="mb-6 text-content-secondary">
        All typography is set in <strong>Inter</strong>. Styles are available as utility classes
        generated from Figma tokens.
      </p>

      <div className="space-y-8">
        <div>
          <h3 className="mb-3 font-semibold text-content-secondary text-xs uppercase tracking-wider">
            Bold
          </h3>
          <div className="space-y-4">
            {boldTokens.map((token) => (
              <div
                key={token.className}
                className="flex items-baseline gap-6 border-border-primary border-b pb-4"
              >
                <div className="w-48 shrink-0">
                  <div className="font-semibold text-sm">{token.name}</div>
                  <code className="text-[11px] text-content-secondary">{token.className}</code>
                </div>
                <div className={token.className}>{token.sample}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-content-secondary text-xs uppercase tracking-wider">
            Semibold
          </h3>
          <div className="space-y-4">
            {semiboldTokens.map((token) => (
              <div
                key={token.className}
                className="flex items-baseline gap-6 border-border-primary border-b pb-4"
              >
                <div className="w-48 shrink-0">
                  <div className="font-semibold text-sm">{token.name}</div>
                  <code className="text-[11px] text-content-secondary">{token.className}</code>
                </div>
                <div className={token.className}>{token.sample}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-content-secondary text-xs uppercase tracking-wider">
            Regular
          </h3>
          <div className="space-y-4">
            {regularTokens.map((token) => (
              <div
                key={token.className}
                className="flex items-baseline gap-6 border-border-primary border-b pb-4"
              >
                <div className="w-48 shrink-0">
                  <div className="font-semibold text-sm">{token.name}</div>
                  <code className="text-[11px] text-content-secondary">{token.className}</code>
                </div>
                <div className={token.className}>{token.sample}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AvatarDemo() {
  return (
    <div id="avatar" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Avatar</h2>
      <div className="flex flex-wrap items-center gap-4">
        <Avatar
          size={16}
          src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?w=128&h=128&fit=crop"
          fallback="16"
        />
        <Avatar
          size={24}
          src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?w=128&h=128&fit=crop"
          fallback="24"
        />
        <Avatar
          size={32}
          src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?w=128&h=128&fit=crop"
          fallback="32"
        />
        <Avatar
          size={40}
          src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?w=128&h=128&fit=crop"
          fallback="40"
        />
        <Avatar
          size={48}
          src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?w=128&h=128&fit=crop"
          fallback="48"
        />
        <Avatar
          size={64}
          src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?w=128&h=128&fit=crop"
          fallback="64"
        />
        <Avatar
          size={88}
          src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?w=128&h=128&fit=crop"
          fallback="88"
        />
        <Avatar
          size={148}
          src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?w=128&h=128&fit=crop"
          fallback="148"
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Avatar
          size={40}
          src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?w=128&h=128&fit=crop"
          fallback="JD"
        />
        <Avatar size={40} fallback="AB" />
        <Avatar size={40} fallback={<CheckCircleIcon className="size-6" />} />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Avatar
          size={24}
          src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?w=128&h=128&fit=crop"
          fallback="JD"
          onlineIndicator={true}
        />
        <Avatar
          size={32}
          src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?w=128&h=128&fit=crop"
          fallback="JD"
          onlineIndicator={true}
        />
        <Avatar
          size={40}
          src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?w=128&h=128&fit=crop"
          fallback="JD"
          onlineIndicator={true}
        />
        <Avatar size={48} fallback="AB" onlineIndicator={true} />
        <Avatar size={64} fallback="AB" onlineIndicator={true} />
        <Avatar size={88} fallback="AB" onlineIndicator={true} />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Avatar
          size={40}
          src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?w=128&h=128&fit=crop"
          fallback="JD"
          platinumShow
        />
        <Avatar
          size={64}
          src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?w=128&h=128&fit=crop"
          fallback="JD"
          platinumShow
        />
        <Avatar
          size={88}
          src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?w=128&h=128&fit=crop"
          fallback="JD"
          platinumShow
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Avatar
          size={40}
          src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?w=128&h=128&fit=crop"
          fallback="JD"
          NSFWShow
        />
        <Avatar
          size={64}
          src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?w=128&h=128&fit=crop"
          fallback="JD"
          NSFWShow
        />
        <Avatar
          size={88}
          src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?w=128&h=128&fit=crop"
          fallback="JD"
          NSFWShow
        />
      </div>

      <div className="flex flex-col gap-2">
        <p className="typography-description-12px-regular text-body-200">
          Half overlap on split background (image and text fallback): corners outside the circle
          should not show an opaque square.
        </p>
        <div className="flex flex-wrap items-end gap-8">
          <div className="relative h-28 w-56 shrink-0 overflow-visible rounded-lg border border-neutral-300">
            <div className="absolute inset-x-0 top-0 h-1/2 bg-[repeating-linear-gradient(135deg,#fca5a5_0_6px,#fde047_6px_12px)]" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[repeating-linear-gradient(-45deg,#93c5fd_0_6px,#86efac_6px_12px)]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <Avatar
                size={64}
                src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?w=128&h=128&fit=crop"
                alt=""
                fallback="JD"
              />
            </div>
          </div>
          <div className="relative h-28 w-56 shrink-0 overflow-visible rounded-lg border border-neutral-300">
            <div className="absolute inset-x-0 top-0 h-1/2 bg-[repeating-linear-gradient(135deg,#fca5a5_0_6px,#fde047_6px_12px)]" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[repeating-linear-gradient(-45deg,#93c5fd_0_6px,#86efac_6px_12px)]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <Avatar size={64} fallback="AB" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AccordionDemo() {
  return (
    <div id="accordion" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Accordion</h2>
      <div className="flex flex-wrap items-start gap-8">
        <div className="w-80">
          <p className="typography-description-12px-regular mb-2 text-content-tertiary">
            Single / Collapsible
          </p>
          <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
              <AccordionTrigger>Section 1</AccordionTrigger>
              <AccordionContent>Content for the first section.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Section 2</AccordionTrigger>
              <AccordionContent>Content for the second section.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Section 3</AccordionTrigger>
              <AccordionContent>Content for the third section.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
        <div className="w-80">
          <p className="typography-description-12px-regular mb-2 text-content-tertiary">Multiple</p>
          <Accordion type="multiple" defaultValue={["item-1", "item-2"]}>
            <AccordionItem value="item-1">
              <AccordionTrigger>Open 1</AccordionTrigger>
              <AccordionContent>Both items are open at once.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Open 2</AccordionTrigger>
              <AccordionContent>Both items are open at once.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
        <div className="w-80">
          <p className="typography-description-12px-regular mb-2 text-content-tertiary">
            Disabled Item
          </p>
          <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
              <AccordionTrigger>Enabled</AccordionTrigger>
              <AccordionContent>This item works normally.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" disabled>
              <AccordionTrigger>Disabled</AccordionTrigger>
              <AccordionContent>You should not see this.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
        <div className="w-80">
          <p className="typography-description-12px-regular mb-2 text-content-tertiary">
            V2 Header Variants
          </p>
          <Accordion type="multiple" defaultValue={["avatar"]}>
            <AccordionItem value="desc">
              <AccordionTrigger description="With a secondary description line.">
                Title + description
              </AccordionTrigger>
              <AccordionContent>Adds context under the title.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="icon">
              <AccordionTrigger leadingIcon={<CrownIcon />} description="With a leading icon.">
                Title + icon
              </AccordionTrigger>
              <AccordionContent>A leading icon identifies the section type.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="avatar">
              <AccordionTrigger avatar={<Avatar size={24} fallback="JD" />} description="@jane_doe">
                Jane Doe
              </AccordionTrigger>
              <AccordionContent>An avatar identifies a person or account.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  );
}

function DrawerViewsDemo() {
  const [step, setStep] = useState(0);
  return (
    <Drawer onOpenChange={() => setStep(0)}>
      <DrawerTrigger asChild>
        <Button>Sheet with views</Button>
      </DrawerTrigger>
      <DrawerContent position="bottom" variant="sheet" step={step}>
        <DrawerHeader onBack={step > 0 ? () => setStep(0) : undefined}>
          <DrawerTitle>{step === 0 ? "Tags" : "Tag options"}</DrawerTitle>
          <DrawerDescription>
            {step === 0
              ? "The sheet turns into a deeper view in place."
              : "Back slides the previous view in from the left."}
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          {step === 0 ? (
            <Button className="w-full" onClick={() => setStep(1)}>
              Tag options
            </Button>
          ) : (
            <DrawerClose asChild>
              <Button className="w-full">Done</Button>
            </DrawerClose>
          )}
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

function DrawerDemo() {
  return (
    <div id="drawer" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Drawer</h2>
      <div className="flex flex-wrap items-start gap-4">
        <Drawer>
          <DrawerTrigger asChild>
            <Button>Right (default)</Button>
          </DrawerTrigger>
          <DrawerContent position="right">
            <DrawerHeader>
              <DrawerTitle>Right Drawer</DrawerTitle>
              <DrawerDescription>Slides in from the right.</DrawerDescription>
            </DrawerHeader>
            <div className="flex-1 p-4">
              <p>Content area.</p>
            </div>
            <DrawerFooter>
              <DrawerClose asChild>
                <Button variant="secondary">Close</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>

        <Drawer>
          <DrawerTrigger asChild>
            <Button>Left</Button>
          </DrawerTrigger>
          <DrawerContent position="left">
            <DrawerHeader>
              <DrawerTitle>Left Drawer</DrawerTitle>
              <DrawerDescription>Slides in from the left.</DrawerDescription>
            </DrawerHeader>
            <div className="flex-1 p-4">
              <p>Content area.</p>
            </div>
            <DrawerFooter>
              <DrawerClose asChild>
                <Button variant="secondary">Close</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>

        <Drawer>
          <DrawerTrigger asChild>
            <Button>Top</Button>
          </DrawerTrigger>
          <DrawerContent position="top">
            <DrawerHeader>
              <DrawerTitle>Top Drawer</DrawerTitle>
              <DrawerDescription>Slides in from the top.</DrawerDescription>
            </DrawerHeader>
            <div className="p-4">
              <p>Content area.</p>
            </div>
            <DrawerFooter>
              <DrawerClose asChild>
                <Button variant="secondary">Close</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>

        <Drawer>
          <DrawerTrigger asChild>
            <Button>Bottom</Button>
          </DrawerTrigger>
          <DrawerContent position="bottom">
            <DrawerHeader>
              <DrawerTitle>Bottom Drawer</DrawerTitle>
              <DrawerDescription>Slides in from the bottom.</DrawerDescription>
            </DrawerHeader>
            <div className="p-4">
              <p>Content area.</p>
            </div>
            <DrawerFooter>
              <DrawerClose asChild>
                <Button variant="secondary">Close</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>

        <Drawer>
          <DrawerTrigger asChild>
            <Button>Side modal</Button>
          </DrawerTrigger>
          <DrawerContent position="right" variant="modal">
            <DrawerHeader>
              <DrawerTitle>Payout Methods</DrawerTitle>
              <DrawerDescription>The V2 modal, 8px clear of the viewport edges.</DrawerDescription>
            </DrawerHeader>
            <div className="flex-1">
              <p>Content area.</p>
            </div>
            <DrawerFooter>
              <Button className="w-full">Continue</Button>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>

        <DrawerViewsDemo />

        <Drawer>
          <DrawerTrigger asChild>
            <Button>Page</Button>
          </DrawerTrigger>
          <DrawerContent variant="page">
            <DrawerHeader>
              <DrawerTitle>Summer launch</DrawerTitle>
              <DrawerDescription>A detail page that rises over this one.</DrawerDescription>
            </DrawerHeader>
            <div className="min-h-0 flex-1 overflow-y-auto p-4 pt-0">
              <p>Content area.</p>
            </div>
          </DrawerContent>
        </Drawer>

        <Drawer>
          <DrawerTrigger asChild>
            <Button variant="secondary">Without Overlay</Button>
          </DrawerTrigger>
          <DrawerContent position="right" overlay={false}>
            <DrawerHeader>
              <DrawerTitle>No Overlay</DrawerTitle>
              <DrawerDescription>No backdrop behind this drawer.</DrawerDescription>
            </DrawerHeader>
            <div className="flex-1 p-4">
              <p>Content area.</p>
            </div>
            <DrawerFooter>
              <DrawerClose asChild>
                <Button variant="secondary">Close</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </div>
    </div>
  );
}

function AlertDemo() {
  return (
    <div id="alert" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Alert</h2>
      <div className="max-w-2xl space-y-4">
        <Alert variant="info" icon={<InfoCircleIcon />}>
          This is an informational alert with enough text to wrap across multiple lines so the icon
          stays aligned to the top of the message.
        </Alert>
        <Alert variant="success" icon={<CheckCircleIcon />}>
          Your changes have been saved successfully.
        </Alert>
        <Alert variant="warning" icon={<WarningTriangleIcon />}>
          Please review your information before proceeding.
        </Alert>
        <Alert variant="error" icon={<ErrorCircleIcon />}>
          An error occurred while processing your request.
        </Alert>
        <Alert variant="info" icon={<InfoCircleIcon />} closable>
          This is a closable info alert.
        </Alert>
        <Alert variant="info" icon={<InfoCircleIcon />} title="Informational title">
          This alert has a title and a description body.
        </Alert>
        <Alert variant="error" icon={<ErrorCircleIcon />} title="Something went wrong" closable>
          This alert shows title, icon, and closable all together.
        </Alert>
        <Alert variant="neutral" title="Heads up">
          This is a general notice with no specific sentiment.
        </Alert>
        <Alert
          variant="neutral"
          title="Heads up"
          action={<a href="#learn-more">Learn more</a>}
          closable
        >
          A neutral alert with an inline link and a close button.
        </Alert>
      </div>
    </div>
  );
}

function BannerDemo() {
  const [defaultBannerVisible, setDefaultBannerVisible] = useState(true);
  const sampleThumb = (
    <div className="typography-description-12px-regular flex size-full items-center justify-center bg-surface-tertiary text-content-secondary">
      img
    </div>
  );
  return (
    <div id="banner" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Banner</h2>
      <div className="flex max-w-4xl flex-col gap-6">
        {defaultBannerVisible ? (
          <Banner
            variant="Default"
            layout="vertical"
            media={sampleThumb}
            eyebrow="HOW TO"
            title="Use Paid Media Links"
            description="Short demo copy for the showcase app."
            primaryAction={<Button variant="brand">Learn more</Button>}
            onDismiss={() => setDefaultBannerVisible(false)}
          />
        ) : (
          <Button
            type="button"
            variant="tertiary"
            size="32"
            onClick={() => setDefaultBannerVisible(true)}
          >
            Show Default banner again
          </Button>
        )}
        <Banner
          variant="Default"
          layout="horizontal"
          media={sampleThumb}
          eyebrow="HOW TO"
          title="Horizontal layout"
          description="Primary action aligns with the text row."
          primaryAction={<Button variant="brand">Learn more</Button>}
        />
        <Banner
          variant="Subtle"
          media={sampleThumb}
          leadBadge={
            <Badge variant="success" leftDot>
              new
            </Badge>
          }
          title="Informational banner"
          description="Body text for OAuth-style or account messaging."
          primaryAction={<Button variant="secondary">Learn more</Button>}
        />
        <Banner
          variant="whatsNew"
          layout="horizontal"
          media={
            <div className="typography-description-12px-regular flex size-full items-center justify-center bg-surface-tertiary text-content-secondary">
              art
            </div>
          }
          title="Perfectly proportioned"
          description="Feature highlight on purple-muted surface."
          textAction={
            <Button
              type="button"
              variant="tertiary"
              size="32"
              className="h-auto min-h-0 px-0 py-1 shadow-none hover:bg-transparent active:bg-transparent"
              rightIcon={<ArrowRightIcon className="size-3" aria-hidden />}
            >
              See how it works
            </Button>
          }
        />
        <Banner
          variant="appStore1"
          eyebrow="Learn"
          title="Guide card"
          description="Gradient card with text CTA."
          textAction={
            <Button
              type="button"
              variant="tertiary"
              size="32"
              className="h-auto min-h-0 px-0 py-1 shadow-none hover:bg-transparent active:bg-transparent"
              rightIcon={<ArrowRightIcon className="size-3" aria-hidden />}
            >
              CTA label
            </Button>
          }
        />
      </div>
    </div>
  );
}

function CriticalBannerDemo() {
  return (
    <div id="critical-banner" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Critical Banner</h2>
      <div className="flex max-w-4xl flex-col gap-6">
        <CriticalBanner
          layout="trailing"
          title="Your account has been suspended"
          ctaLabel="Contact support"
        >
          We detected activity that violates our terms of service. Contact support to resolve this
          before you can continue.
        </CriticalBanner>
        <CriticalBanner
          layout="under"
          title="We couldn't process your payment"
          ctaLabel="Update payment method"
        >
          Your subscription payment was declined. Update your payment method now to avoid losing
          access to your account and its content.
        </CriticalBanner>
        <CriticalBanner layout="trailing">
          This is the body text for a critical in-app alert, shown without a title.
        </CriticalBanner>
      </div>
    </div>
  );
}

function EmptyStateDemo() {
  const artwork = (
    <div className="relative h-full w-full bg-surface-secondary">
      <div className="absolute top-10 left-3 size-20 rounded-full bg-surface-primary" />
      <div className="absolute top-6 left-20 size-36 rounded-full bg-surface-tertiary" />
      <div className="absolute top-24 left-48 size-24 rounded-full bg-surface-primary" />
    </div>
  );

  const stringSlotMediaSrc = `data:image/svg+xml,${encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="280" viewBox="0 0 400 280"><rect width="400" height="280" fill="%23e5e7eb"/><circle cx="200" cy="140" r="40" fill="%239ca3af"/></svg>',
  )}`;

  return (
    <div id="empty-state" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Empty State</h2>
      <h3 className="typography-header-heading-xs text-content-secondary">
        ReactNode slots (previous pattern)
      </h3>
      <p className="typography-body-small-14px-regular max-w-xl text-content-secondary">
        Pass elements for <code className="typography-body-small-14px-regular">media</code>,{" "}
        <code className="typography-body-small-14px-regular">title</code>,{" "}
        <code className="typography-body-small-14px-regular">description</code>, and actions—for
        example custom layout around an image and explicit{" "}
        <code className="typography-body-small-14px-regular">Button</code> components (including{" "}
        <code className="typography-body-small-14px-regular">asChild</code> links).
      </p>
      <div className="flex flex-wrap items-start gap-8">
        <EmptyState
          variant="default"
          media={artwork}
          title={<span className="whitespace-pre-line">{"Empty Vault\nFull Potential!"}</span>}
          description={
            <span className="text-content-tertiary">
              Title and description as custom nodes (e.g. i18n with line breaks or{" "}
              <code className="typography-body-small-14px-regular">Trans</code>
              ).
            </span>
          }
          primaryAction={
            <Button variant="primary" asChild>
              <a href="#empty-state">Discover as link CTA</a>
            </Button>
          }
        />
        <EmptyState
          variant="centered"
          media={artwork}
          title="Empty Vault, Full Potential!"
          description="Add your photos to the Vault to start sharing your creations and earning."
          primaryAction={<Button variant="brand">Add Media to Vault</Button>}
          secondaryAction={<Button variant="secondary">Learn more</Button>}
        />
        <EmptyState
          variant="centered"
          title="Page-level empty state"
          titleAs="h1"
          description="A whole-page state renders its string title as an h1."
        />
      </div>
      <h3 className="typography-header-heading-xs mt-6 text-content-secondary">String slots</h3>
      <p className="typography-body-small-14px-regular max-w-xl text-content-secondary">
        Title, description, media URL, and action labels as strings: typography and buttons are
        applied inside <code className="typography-body-small-14px-regular">EmptyState</code>.
      </p>
      <div className="flex flex-wrap items-start gap-8">
        <EmptyState
          variant="default"
          media={stringSlotMediaSrc}
          title="All strings"
          description="Media is a URL string (inline SVG). Primary and secondary actions are label strings."
          primaryAction="Primary action"
          secondaryAction="Secondary action"
        />
      </div>
      <h3 className="typography-header-heading-xs mt-6 text-content-secondary">Inline</h3>
      <p className="typography-body-small-14px-regular max-w-xl text-content-secondary">
        <code className="typography-body-small-14px-regular">InlineEmptyState</code> is one quiet
        line for a card, table or panel that has nothing to show yet.
      </p>
      <div className="max-w-xl rounded-md border border-border-primary bg-surface-primary">
        <InlineEmptyState>No links in this campaign yet.</InlineEmptyState>
      </div>
    </div>
  );
}

function ProfileHeaderDemo() {
  const editable = { className: "w-90.25", onEditAvatar: () => {}, onEditBanner: () => {} };
  return (
    <div id="profile-header" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Profile Header</h2>
      <div className="flex flex-wrap items-start gap-8">
        <ProfileHeader {...editable} name="Display Name" handle="handle" />
        <ProfileHeader
          {...editable}
          name="Jane Doe"
          handle="jane_doe"
          avatarSrc="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&h=160&fit=crop"
          bannerSrc="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=722&h=202&fit=crop"
        />
      </div>
    </div>
  );
}

function CreatorCoverDemo() {
  const sampleImage =
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=900&fit=crop";

  return (
    <div id="creator-cover" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Creator Cover</h2>
      <p className="typography-body-small-14px-regular max-w-xl text-content-secondary">
        Profile hero with a blurred backdrop, central cover image, status pill, name, tagline, and
        primary CTA. Pass strings for the simple API or nodes for full control.
      </p>
      <div className="flex flex-wrap items-start gap-8">
        <div className="w-[393px]">
          <CreatorCover
            imageSrc={sampleImage}
            imageAlt="Jane Doe"
            name="JANE DOE"
            tagline="GLOBAL POPSTAR"
            tag="New Joiner"
            action={
              <Button variant="brand" size="48" fullWidth>
                Join for free for 7 days
              </Button>
            }
          />
        </div>
        <div className="w-[393px]">
          <CreatorCover
            imageSrc={sampleImage}
            imageAlt="Jane Doe"
            name="JANE DOE"
            action={
              <Button variant="brand" size="48" fullWidth>
                Subscribe
              </Button>
            }
          />
        </div>
      </div>
    </div>
  );
}

function ButtonDemo() {
  return (
    <div id="button" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Button</h2>
      <div className="flex flex-wrap items-center gap-4">
        <Button variant="primary">Label</Button>
        <Button variant="secondary">Label</Button>
        <Button variant="tertiary">Label</Button>
        <Button variant="tertiaryMuted">Label</Button>
        <Button variant="outline">Label</Button>
        <Button variant="brand">Label</Button>
        <Button variant="destructive">Label</Button>
        <Button variant="secondaryDestructive">Label</Button>
        <Button variant="ai">Label</Button>
        <div className="rounded-xs bg-surface-primary-inverted p-3">
          <Button variant="white">Label</Button>
        </div>
        <Button variant="alwaysBlack">Label</Button>
        <Button variant="link">Label</Button>
        <Button variant="tertiaryDestructive">Label</Button>
        <Button variant="text">Label</Button>
      </div>

      <div className="flex flex-wrap items-center gap-4 rounded-xs bg-surface-primary-inverted p-4">
        <Button variant="primary" negative>
          Label
        </Button>
        <Button variant="secondary" negative>
          Label
        </Button>
        <Button variant="tertiary" negative>
          Label
        </Button>
        <Button variant="outline" negative>
          Label
        </Button>
        <Button variant="primary" negative disabled>
          Label
        </Button>
        <Button variant="outline" negative disabled>
          Label
        </Button>
      </div>

      <div className="flex flex-wrap items-end gap-4">
        <Button size="48">Label</Button>
        <Button size="40">Label</Button>
        <Button size="32">Label</Button>
        <Button variant="text" size="24">
          Label
        </Button>
      </div>

      <div className="space-y-3">
        {(["48", "40", "32"] as const).map((size) => (
          <div key={size} className="flex flex-wrap items-center gap-3">
            <Button variant="primary" size={size}>
              Label
            </Button>
            <Button variant="secondary" size={size}>
              Label
            </Button>
            <Button variant="tertiary" size={size}>
              Label
            </Button>
            <Button variant="outline" size={size}>
              Label
            </Button>
            <Button variant="brand" size={size}>
              Label
            </Button>
            <Button variant="destructive" size={size}>
              Label
            </Button>
            <Button variant="secondaryDestructive" size={size}>
              Label
            </Button>
            <Button variant="ai" size={size}>
              Label
            </Button>
            <div className="rounded-xs bg-surface-primary-inverted p-2">
              <Button variant="white" size={size}>
                Label
              </Button>
            </div>
            <Button variant="alwaysBlack" size={size}>
              Label
            </Button>
            <Button variant="link" size={size}>
              Label
            </Button>
            <Button variant="tertiaryDestructive" size={size}>
              Label
            </Button>
            <Button variant="text" size={size}>
              Label
            </Button>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button variant="primary" disabled>
          Label
        </Button>
        <Button variant="secondary" disabled>
          Label
        </Button>
        <Button variant="tertiary" disabled>
          Label
        </Button>
        <Button variant="brand" disabled>
          Label
        </Button>
        <Button variant="link" disabled>
          Label
        </Button>
        <Button variant="destructive" disabled>
          Label
        </Button>
        <Button variant="secondaryDestructive" disabled>
          Label
        </Button>
        <div className="rounded-xs bg-surface-primary-inverted p-3">
          <Button variant="white" disabled>
            Label
          </Button>
        </div>
        <Button variant="tertiaryDestructive" disabled>
          Label
        </Button>
        <Button variant="text" disabled>
          Label
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button variant="primary" loading>
          Label
        </Button>
        <Button variant="secondary" loading>
          Label
        </Button>
        <Button variant="tertiary" loading>
          Label
        </Button>
        <Button variant="brand" loading>
          Label
        </Button>
        <Button variant="link" loading>
          Label
        </Button>
        <Button variant="destructive" loading>
          Label
        </Button>
        <div className="rounded-xs bg-surface-primary-inverted p-3">
          <Button variant="white" loading>
            Label
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button variant="primary" leftIcon={<HomeIcon />}>
          Label
        </Button>
        <Button variant="primary" rightIcon={<HomeIcon />}>
          Label
        </Button>
        <Button variant="brand" leftIcon={<HomeIcon />} rightIcon={<HomeIcon />}>
          Label
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button variant="brand" price="$9.99/month">
          Subscribe
        </Button>
        <Button fullWidth variant="brand" discount="$X.XX" price="$X.XX/ month">
          Join now
        </Button>
        <div className="rounded-xs bg-surface-primary-inverted p-3">
          <Button variant="brand" rightIcon={<CrownIcon />} discount="$X.XX" price="$X.XX/ month">
            Join now
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button variant="primary" asChild>
          <a href="#link">Link as Primary</a>
        </Button>
        <Button variant="brand" asChild>
          <a href="#link">Link as Brand</a>
        </Button>
      </div>
    </div>
  );
}

function ButtonStackDemo() {
  return (
    <div id="buttonstack" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Button Stack</h2>
      <div className="flex flex-col gap-6">
        <div className="w-80 max-w-full">
          <p className="typography-body-small-14px-regular mb-2 text-content-secondary">
            Horizontal (equal width)
          </p>
          <ButtonStack direction="horizontal">
            <Button variant="outline">Cancel</Button>
            <Button variant="primary">Confirm</Button>
          </ButtonStack>
        </div>
        <div className="w-80 max-w-full">
          <p className="typography-body-small-14px-regular mb-2 text-content-secondary">
            Vertical (full width)
          </p>
          <ButtonStack direction="vertical">
            <Button variant="primary">Confirm</Button>
            <Button variant="outline">Cancel</Button>
          </ButtonStack>
        </div>
      </div>
    </div>
  );
}

function BadgeDemo() {
  return (
    <div id="badge" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Badge</h2>
      <div className="flex flex-wrap gap-4">
        <Badge variant="default">Default</Badge>
        <Badge variant="dark">Dark</Badge>
        <Badge variant="info">Info</Badge>
        <Badge variant="success">Success</Badge>
        <Badge variant="warning">Warning</Badge>
        <Badge variant="error">Error</Badge>
        <Badge variant="special">Special</Badge>
        <Badge variant="brand">Brand</Badge>
        <Badge variant="pink">Pink</Badge>
        <Badge variant="online">Online</Badge>
        <Badge variant="brandLight">Brand light</Badge>
        <Badge variant="pinkLight">Pink light</Badge>
        <Badge variant="default" leftDot={false}>
          No dot
        </Badge>
        <Badge variant="info" leftDot={false} leftIcon={<InfoCircleIcon />}>
          Left icon
        </Badge>
        <Badge variant="success" leftDot={false} rightIcon={<ArrowUpRightIcon />}>
          Right icon
        </Badge>
      </div>
      <div className="flex flex-wrap gap-4">
        <Badge variant="successColour">Success</Badge>
        <Badge variant="warningColour">Warning</Badge>
        <Badge variant="errorColour">Error</Badge>
        <Badge variant="infoColour">Info</Badge>
        <Badge variant="aiGenerated" leftDot={false} leftIcon={<AIIcon className="size-2.5" />}>
          AI Generated
        </Badge>
      </div>
      <div className="flex flex-wrap gap-4 rounded-xs bg-surface-primary-inverted p-4">
        <Badge variant="negative">Negative</Badge>
        <Badge variant="alwaysWhite">Always White</Badge>
      </div>
    </div>
  );
}

function LinkDemo() {
  return (
    <div id="link" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Link</h2>
      <div className="flex flex-col gap-6">
        {(["16", "14"] as const).map((size) => (
          <div key={size} className="flex flex-wrap items-center gap-6">
            <Link href="#" variant="primary" size={size}>
              Primary {size}px
            </Link>
            <Link href="#" variant="brand" size={size}>
              Brand {size}px
            </Link>
            <Link href="#" variant="primary" size={size} leftIcon={<WalletIcon />}>
              Left icon
            </Link>
            <Link href="#" variant="brand" size={size} rightIcon={<ArrowUpRightIcon />}>
              Right icon
            </Link>
            <Link href="#" variant="primary" size={size} disabled>
              Disabled
            </Link>
            <Link href="#" variant="subtle" size={size} rightIcon={<ArrowRightIcon />}>
              Subtle
            </Link>
          </div>
        ))}
        <p className="typography-description-12px-regular max-w-xs text-content-secondary">
          A flat fee applies to every crypto payout.{" "}
          <Link href="#" variant="inherit" size="inherit">
            Learn more about payout fees
          </Link>
        </p>
      </div>
    </div>
  );
}

function SubscribeButtonDemo() {
  return (
    <div id="subscribebutton" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Subscribe Button</h2>
      <div className="flex flex-wrap items-center gap-4">
        <SubscribeButton variant="primary" price="$9.99/mo" discount="$19.99" />
        <SubscribeButton variant="secondary" price="$9.99/mo" discount="$19.99" />
        <SubscribeButton variant="tertiary" price="$9.99/mo" discount="$19.99" />
        <SubscribeButton variant="outline" price="$9.99/mo" discount="$19.99" />
        <SubscribeButton variant="brand" price="$9.99/mo" discount="$19.99" />
        <SubscribeButton variant="primary" price="$9.99/mo" />
      </div>

      <div className="flex flex-wrap items-center gap-4 rounded-xs bg-surface-primary-inverted p-4">
        <SubscribeButton variant="primary" negative price="$9.99/mo" discount="$19.99" />
        <SubscribeButton variant="secondary" negative price="$9.99/mo" discount="$19.99" />
        <SubscribeButton variant="tertiary" negative price="$9.99/mo" discount="$19.99" />
        <SubscribeButton variant="outline" negative price="$9.99/mo" discount="$19.99" />
      </div>

      <div className="flex flex-wrap items-end gap-4">
        <SubscribeButton size="48" price="$9.99/mo" discount="$19.99" />
        <SubscribeButton size="40" price="$9.99/mo" discount="$19.99" />
        <SubscribeButton size="32" price="$9.99/mo" discount="$19.99" />
      </div>

      <div className="w-80">
        <SubscribeButton variant="brand" fullWidth price="$9.99/mo" discount="$19.99" />
      </div>
    </div>
  );
}

function FavouriteButtonDemo() {
  const [favourited, setFavourited] = useState(false);
  return (
    <div id="favouritebutton" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Favourite Button</h2>
      <div className="flex flex-wrap items-center gap-4">
        <FavouriteButton favourited={false} aria-label="Favourite" />
        <FavouriteButton favourited aria-label="Favourite" />
        <FavouriteButton
          favourited={favourited}
          size="40"
          aria-label="Favourite"
          onClick={() => setFavourited((value) => !value)}
        />
      </div>
    </div>
  );
}

function IconButtonDemo() {
  return (
    <div id="iconbutton" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Icon Button</h2>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-4">
          <IconButton variant="primary" icon={<HomeIcon />} aria-label="Home" />
          <IconButton variant="secondary" icon={<HomeIcon />} aria-label="Home" />
          <IconButton variant="tertiary" icon={<HomeIcon />} aria-label="Home" />
          <IconButton variant="outline" icon={<HomeIcon />} aria-label="Home" />
          <IconButton variant="error" icon={<CrossIcon />} aria-label="Close" />
          <IconButton variant="black" icon={<HomeIcon />} aria-label="Home" />
        </div>

        <div className="rounded-xs bg-surface-primary-inverted p-4">
          <div className="flex flex-wrap items-center gap-4">
            <IconButton variant="primary" negative icon={<HomeIcon />} aria-label="Home" />
            <IconButton variant="secondary" negative icon={<HomeIcon />} aria-label="Home" />
            <IconButton variant="tertiary" negative icon={<HomeIcon />} aria-label="Home" />
            <IconButton variant="outline" negative icon={<HomeIcon />} aria-label="Home" />
            <IconButton variant="white" icon={<HomeIcon />} aria-label="Home" />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <IconButton variant="brand" icon={<HomeIcon />} aria-label="Home" />
          <IconButton variant="upsell" icon={<HomeIcon />} aria-label="Home" />
          <IconButton variant="tertiaryDestructive" icon={<CrossIcon />} aria-label="Close" />
          <IconButton variant="navTray" icon={<HomeIcon />} aria-label="Home" />
        </div>

        <div className="rounded-xs bg-surface-primary-inverted p-4">
          <div className="flex flex-wrap items-center gap-4">
            <IconButton variant="contrast" icon={<HomeIcon />} aria-label="Home" />
            <IconButton variant="messaging" icon={<PlusIcon />} aria-label="Add" />
            <IconButton variant="overlay" icon={<CrossIcon />} aria-label="Close" />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <IconButton variant="primary" icon={<HomeIcon />} size="24" aria-label="Home" />
          <IconButton variant="primary" icon={<HomeIcon />} size="32" aria-label="Home" />
          <IconButton variant="primary" icon={<HomeIcon />} size="40" aria-label="Home" />
          <IconButton variant="primary" icon={<HomeIcon />} size="48" aria-label="Home" />
          <IconButton variant="primary" icon={<HomeIcon />} size="52" aria-label="Home" />
          <IconButton variant="primary" icon={<HomeIcon />} size="72" aria-label="Home" />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <IconButton variant="primary" icon={<HomeIcon />} disabled aria-label="Home" />
          <IconButton variant="secondary" icon={<HomeIcon />} disabled aria-label="Home" />
          <IconButton variant="tertiary" icon={<HomeIcon />} disabled aria-label="Home" />
          <IconButton variant="brand" icon={<HomeIcon />} disabled aria-label="Home" />
          <IconButton
            variant="tertiaryDestructive"
            icon={<CrossIcon />}
            disabled
            aria-label="Close"
          />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <IconButton variant="tertiary" icon={<HomeIcon />} counterValue={5} aria-label="Home" />
          <IconButton variant="tertiary" icon={<HomeIcon />} counterValue={12} aria-label="Home" />
          <IconButton variant="navTray" icon={<HomeIcon />} counterValue={99} aria-label="Home" />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <IconButton variant="stop" icon={<StopIcon />} size="52" aria-label="Stop" />
          <IconButton
            variant="microphone"
            icon={<MicrophoneIcon />}
            size="52"
            aria-label="Microphone"
          />
        </div>
      </div>
    </div>
  );
}

function ButtonIconGroupDemo() {
  return (
    <div id="buttonicongroup" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Button Icon Group</h2>
      <div className="space-y-6">
        <ButtonIconGroup aria-label="Post actions">
          <IconButton variant="tertiary" size="48" icon={<HeartIcon />} aria-label="Like" />
          <IconButton variant="tertiary" size="48" icon={<ReplyIcon />} aria-label="Reply" />
          <IconButton variant="tertiary" size="48" icon={<ShareIcon />} aria-label="Share" />
        </ButtonIconGroup>

        <ButtonIconGroup aria-label="Media controls">
          <IconButton variant="tertiary" size="48" icon={<PlayIcon />} aria-label="Play" />
          <IconButton variant="tertiary" size="48" icon={<PauseIcon />} aria-label="Pause" />
          <IconButton
            variant="tertiary"
            size="48"
            icon={<ForwardIcon />}
            aria-label="Skip forward"
          />
          <IconButton variant="tertiary" size="48" icon={<RepeatIcon />} aria-label="Repeat" />
        </ButtonIconGroup>

        <ButtonIconGroup aria-label="Editing tools">
          <IconButton variant="secondary" size="40" icon={<EditIcon />} aria-label="Edit" />
          <IconButton variant="secondary" size="40" icon={<CopyIcon />} aria-label="Copy" />
          <IconButton variant="secondary" size="40" icon={<TrashBinIcon />} aria-label="Delete" />
        </ButtonIconGroup>

        <ButtonIconGroup orientation="vertical" aria-label="Media controls vertical">
          <IconButton variant="tertiary" size="48" icon={<PlayIcon />} aria-label="Play" />
          <IconButton variant="tertiary" size="48" icon={<PauseIcon />} aria-label="Pause" />
          <IconButton
            variant="tertiary"
            size="48"
            icon={<ForwardIcon />}
            aria-label="Skip forward"
          />
        </ButtonIconGroup>
      </div>
    </div>
  );
}

function AudioRecordButtonDemo() {
  const [status, setStatus] = useState<AudioRecordButtonStatus>("idle");

  return (
    <div id="audiorecordbutton" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Audio Record Button</h2>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-4">
          <AudioRecordButton status="idle" />
          <AudioRecordButton status="recording" />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <AudioRecordButton size="32" />
          <AudioRecordButton size="40" />
          <AudioRecordButton size="48" />
          <AudioRecordButton size="52" />
          <AudioRecordButton size="72" />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <AudioRecordButton
            status={status}
            onClick={() => setStatus((s) => (s === "idle" ? "recording" : "idle"))}
          />
          <span className="typography-body-2-regular text-content-secondary">
            Click to toggle recording
          </span>
        </div>
      </div>
    </div>
  );
}

function UserItemTrailingDemo() {
  return (
    <section>
      <h2 className="typography-header-heading-sm mb-4">UserItem trailing</h2>
      <div className="flex max-w-sm flex-col gap-2">
        <UserItem
          user={{ displayName: "Jane Doe", handle: "jane_doe" }}
          avatarSize={32}
          showHandle={false}
          trailing={<UserItemTrailing value="$14,523.59" meta="12 purchases" />}
        />
        <UserItem
          user={{ displayName: "Alex Kim", handle: "alex_kim" }}
          avatarSize={32}
          showHandle={false}
          trailing={<UserItemTrailing value="$980.00" meta="3 purchases" />}
        />
      </div>
      <h3 className="typography-body-default-16px-semibold mt-4 mb-2">UserItem padding</h3>
      <div className="flex max-w-sm flex-col gap-2">
        {(["md", "none"] as const).map((padding) => (
          <div key={padding} className="flex flex-col gap-1">
            <div className="bg-surface-secondary">
              <UserItem
                padding={padding}
                user={{ displayName: "Jane Doe", handle: "jane_doe" }}
                avatarSize={32}
              />
            </div>
            <p className="typography-description-12px-regular text-content-secondary">
              padding={padding}
            </p>
          </div>
        ))}
      </div>
      <h3 className="typography-body-default-16px-semibold mt-4 mb-2">UserItem avatarShape</h3>
      <div className="flex max-w-sm flex-col gap-2">
        {(["circle", "square"] as const).map((avatarShape) => (
          <UserItem
            key={avatarShape}
            avatarShape={avatarShape}
            padding="none"
            user={{ displayName: "Jane Doe", handle: "jane_doe" }}
            avatarSize={24}
            secondary={`avatarShape=${avatarShape}`}
            showHandle={false}
          />
        ))}
      </div>
    </section>
  );
}

function TrendPillDemo() {
  return (
    <section>
      <h2 className="typography-header-heading-sm mb-4">TrendPill</h2>
      <div className="flex flex-wrap items-center gap-2">
        <TrendPill label="$240 vs Jun" trend="positive" />
        <TrendPill label="$85 vs Jun" trend="negative" />
      </div>
    </section>
  );
}

function AnimatedNumberDemo() {
  const [value, setValue] = React.useState(1240);
  return (
    <section>
      <h2 className="typography-header-heading-sm mb-4">AnimatedNumber</h2>
      <div className="flex flex-wrap items-center gap-4">
        <AnimatedNumber value={value} variant="roll" />
        <AnimatedNumber value={value} variant="count" />
        <Button size="32" onClick={() => setValue((v) => v + 310)}>
          Increase
        </Button>
      </div>
    </section>
  );
}

function AiButtonDemo() {
  const [active, setActive] = React.useState(false);
  return (
    <section>
      <h2 className="typography-header-heading-sm mb-4">AiButton</h2>
      <div className="flex flex-wrap items-center gap-4">
        <AiButton size="24" label="Analyse" />
        <AiButton size="32" label="Analyse" />
        <AiButton size="40" label="Analyse" />
        <AiButton
          label="Get advice"
          activeLabel="Thinking"
          active={active}
          onClick={() => setActive((a) => !a)}
        />
      </div>
    </section>
  );
}

function DemographicsDemo() {
  const rows = [
    { code: "us", label: "United States", value: 52.6 },
    { code: "gb", label: "United Kingdom", value: 21.4 },
    { code: "nl", label: "Netherlands", value: 12.8 },
    { code: "zz", label: "Unknown", value: 8.2 },
  ];
  return (
    <section>
      <h2 className="typography-header-heading-sm mb-4">Demographics</h2>
      <div className="flex w-full max-w-sm flex-col gap-4">
        {rows.map((row) => (
          <Demographics
            key={row.code}
            icon={<CountryFlag country={row.code} />}
            label={row.label}
            value={row.value}
            formattedValue={`${row.value}%`}
          />
        ))}
        <Demographics label="Direct" value={64} formattedValue="64%" />
      </div>
    </section>
  );
}

const TAG_PICKER_OPTIONS: TagPickerOption[] = [
  { value: "whale", label: "Whale", emoji: "🐳", colour: "blue" },
  { value: "top", label: "Top spender", emoji: "💎", colour: "purple" },
  { value: "owl", label: "Night owl" },
  { value: "tipper", label: "Big tipper", emoji: "💰", colour: "amber" },
];

function TagPickerDemo() {
  const [options, setOptions] = React.useState(TAG_PICKER_OPTIONS);
  const [value, setValue] = React.useState(["whale"]);
  return (
    <div id="tag-picker" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">TagPicker</h2>
      <div className="w-80">
        <TagPicker
          label="Tags"
          options={options}
          value={value}
          onValueChange={setValue}
          onCreate={({ label, emoji }) => {
            const option = { value: `${label}-${options.length}`, label, emoji };
            setOptions((current) => [...current, option]);
            setValue((current) => [...current, option.value]);
          }}
          onColourChange={(tagValue, colour) =>
            setOptions((current) =>
              current.map((option) => (option.value === tagValue ? { ...option, colour } : option)),
            )
          }
          onReorder={(order) =>
            setOptions((current) =>
              order
                .map((v) => current.find((option) => option.value === v))
                .filter((option): option is TagPickerOption => option !== undefined),
            )
          }
        />
      </div>
    </div>
  );
}

function TagDemo() {
  return (
    <div id="tag" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Tag</h2>
      {(["20", "16"] as const).map((size) => (
        <div key={size} className="flex flex-wrap items-center gap-4">
          {(["gray", "blue", "teal", "green", "amber", "red", "pink", "purple"] as const).map(
            (variant) => (
              <Tag
                key={variant}
                variant={variant}
                size={size}
                leadingIcon="🐳"
                onRemove={() => {}}
                removeLabel="Remove Whale"
                removeVisibility="hover"
              >
                Whale
              </Tag>
            ),
          )}
          <Tag size={size}>+2</Tag>
          <Tag
            size={size}
            variant="purple"
            leadingIcon="💎"
            selected
            onRemove={() => {}}
            removeLabel="Remove Top spender"
          >
            Top spender
          </Tag>
        </div>
      ))}
    </div>
  );
}

function PillDemo() {
  return (
    <div id="pill" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Pill</h2>
      <div className="flex flex-wrap gap-4">
        <Pill variant="green">Green</Pill>
        <Pill variant="grey">Grey</Pill>
        <Pill variant="blue">Blue</Pill>
        <Pill variant="gold">Gold</Pill>
        <Pill variant="pinkLight">Pink Light</Pill>
        <Pill variant="base">Base</Pill>
        <Pill variant="brand">Brand</Pill>
        <Pill variant="brandLight">Brand light</Pill>
        <Pill variant="beta">Beta</Pill>
        <Pill variant="error">Error</Pill>
        <Pill variant="red">Red</Pill>
      </div>

      <div className="flex flex-wrap gap-4 rounded-xs bg-surface-primary-inverted p-4">
        <Pill variant="contrast">Contrast</Pill>
        <Pill variant="negative">Negative</Pill>
      </div>

      <div className="flex flex-wrap gap-4">
        <Pill variant="brand" leftIcon={<CheckCircleIcon className="size-3" />}>
          Left icon
        </Pill>
        <Pill variant="blue" rightIcon={<ArrowUpRightIcon className="size-3" />}>
          Right icon
        </Pill>
      </div>
    </div>
  );
}

function CheckboxDemo() {
  return (
    <div id="checkbox" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Checkbox</h2>
      <div className="flex flex-col gap-4">
        <Checkbox label="Default checkbox (20px)" />
        <Checkbox
          label="Compact checkbox (16px)"
          size="16"
          helperText="Used in dense surfaces like data tables"
        />
        <Checkbox label="Small text size" size="small" helperText="Label and helper are smaller" />
        <Checkbox label="Checked checkbox" checked />
        <Checkbox label="Indeterminate checkbox" checked="indeterminate" />
        <Checkbox label="Disabled checkbox" disabled />
        <Checkbox label="Disabled checked" disabled checked />
        <Checkbox label="Disabled indeterminate" disabled checked="indeterminate" />
        <Checkbox label="With helper text" helperText="This field is required" />
        <Checkbox aria-label="Standalone checkbox" />
      </div>
    </div>
  );
}

function RadioDemo() {
  return (
    <div id="radio" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Radio</h2>
      <RadioGroup defaultValue="option1" aria-label="Options" className="flex flex-col gap-4">
        <Radio label="Option 1" value="option1" helperText="This is the first option" />
        <Radio label="Option 2" value="option2" helperText="This is the second option" />
        <Radio label="Option 3" value="option3" />
      </RadioGroup>

      <RadioGroup
        defaultValue="ai"
        aria-label="Creator type"
        className="flex w-full max-w-sm flex-col gap-3"
      >
        <Radio
          variant="card"
          value="person"
          label="I'm a real person"
          helperText="Your content is not made using AI."
          icon={<UserIcon filled />}
        />
        <Radio
          variant="card"
          value="ai"
          label="I'm an AI creator"
          helperText="Your content is made using AI."
          icon={<AIIcon filled />}
        />
      </RadioGroup>

      <RadioGroup defaultValue="a" aria-label="Small options" className="flex flex-col gap-4">
        <Radio size="small" label="Option A" value="a" />
        <Radio size="small" label="Option B" value="b" />
        <Radio size="small" label="Option C" value="c" />
      </RadioGroup>

      <RadioGroup
        disabled
        defaultValue="x"
        aria-label="Disabled options"
        className="flex flex-col gap-4"
      >
        <Radio label="Option 1" value="x" />
        <Radio label="Option 2" value="y" />
        <Radio label="Option 3" value="z" />
      </RadioGroup>

      <RadioGroup defaultValue="jane" aria-label="People" className="flex w-80 flex-col gap-2">
        <Radio
          layout="trailing"
          label="Jane Doe"
          helperText="@jane_doe"
          value="jane"
          avatar={
            <Avatar
              size={32}
              src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?w=128&h=128&fit=crop"
              alt="Jane Doe"
              fallback="JD"
              onlineIndicator
            />
          }
        />
        <Radio
          layout="trailing"
          label="Sam Rivers"
          helperText="@sam_rivers"
          value="sam"
          avatar={<Avatar size={32} fallback="SR" />}
        />
        <Radio
          label="Leading with avatar"
          helperText="Radio placed before the avatar"
          value="leading-avatar"
          avatar={<Avatar size={32} fallback="LA" />}
        />
      </RadioGroup>
    </div>
  );
}

const AUTOCOMPLETE_OPTIONS = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
  { value: "date", label: "Date" },
  { value: "elderberry", label: "Elderberry" },
];

function AutocompleteDemo() {
  const [controlled, setControlled] = useState<string | null>("apple");

  return (
    <div id="autocomplete" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Autocomplete</h2>
      <div className="flex max-w-sm flex-col gap-4">
        <Autocomplete
          label="Default"
          placeholder="Search..."
          options={AUTOCOMPLETE_OPTIONS}
          emptyText="No results"
        />
        <Autocomplete
          label="Size 40"
          placeholder="Search..."
          size="40"
          options={AUTOCOMPLETE_OPTIONS}
          emptyText="No results"
        />
        <Autocomplete
          label="Size 32"
          placeholder="Search..."
          size="32"
          options={AUTOCOMPLETE_OPTIONS}
          emptyText="No results"
        />
        <Autocomplete
          label="With helper"
          placeholder="Search..."
          helperText="Pick a fruit"
          options={AUTOCOMPLETE_OPTIONS}
          emptyText="No results"
        />
        <Autocomplete
          label="Error"
          placeholder="Search..."
          error
          errorMessage="This field is required"
          options={AUTOCOMPLETE_OPTIONS}
          emptyText="No results"
        />
        <Autocomplete
          label="Disabled"
          placeholder="Search..."
          disabled
          options={AUTOCOMPLETE_OPTIONS}
          emptyText="No results"
        />
        <Autocomplete
          label="With left icon"
          placeholder="Search..."
          leftIcon={<HomeIcon />}
          options={AUTOCOMPLETE_OPTIONS}
          emptyText="No results"
        />
        <Autocomplete
          label="Clearable"
          placeholder="Search..."
          clearable
          clearAriaLabel="Clear selection"
          defaultValue="banana"
          options={AUTOCOMPLETE_OPTIONS}
          emptyText="No results"
        />
        <Autocomplete
          label="Multi-select"
          placeholder="Select fruits..."
          multiple
          defaultValue={["apple", "cherry"]}
          options={AUTOCOMPLETE_OPTIONS}
          emptyText="No results"
        />
        <Autocomplete
          label="Controlled"
          placeholder="Search..."
          value={controlled}
          onChange={setControlled}
          options={AUTOCOMPLETE_OPTIONS}
          emptyText="No results"
        />
        <Autocomplete
          label="Grouped with pinned"
          placeholder="Find a product or price..."
          options={[
            { value: "__new__", label: "+ Create new product", pinned: true },
            {
              value: "price:demo-1",
              label: "$19.99 (one-off)",
              groupId: "demo-product",
            },
            {
              value: "price:demo-2",
              label: "$9.99 / month",
              groupId: "demo-product",
            },
            {
              value: "price:pro-1",
              label: "$99.00 / year",
              groupId: "pro-plan",
            },
            {
              value: "price:pro-2",
              label: "$29.00 / month",
              groupId: "pro-plan",
            },
          ]}
          groups={[
            { id: "demo-product", label: "Demo Product" },
            { id: "pro-plan", label: "Pro Plan" },
          ]}
          renderOption={(opt) =>
            opt.pinned ? (
              <span>{opt.label}</span>
            ) : (
              <span className="pl-4 text-content-secondary">{opt.label}</span>
            )
          }
          emptyText="No products match"
        />
      </div>
    </div>
  );
}

function SelectDemo() {
  return (
    <div id="select" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Select</h2>
      <div className="mb-4 flex max-w-sm flex-col gap-4 rounded-lg bg-surface-primary p-6">
        <Select label="Elevated" placeholder="Select an option" size="40" surface="elevated">
          <SelectContent>
            <SelectItem value="a">Option A</SelectItem>
            <SelectItem value="b">Option B</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex max-w-sm flex-col gap-4">
        <Select label="Size 48" placeholder="Select an option" size="48">
          <SelectContent>
            <SelectItem value="a">Option A</SelectItem>
            <SelectItem value="b">Option B</SelectItem>
            <SelectItem value="c">Option C</SelectItem>
          </SelectContent>
        </Select>
        <Select label="Size 40" placeholder="Select an option" size="40">
          <SelectContent>
            <SelectItem value="a">Option A</SelectItem>
            <SelectItem value="b">Option B</SelectItem>
            <SelectItem value="c">Option C</SelectItem>
          </SelectContent>
        </Select>
        <Select label="Size 32" placeholder="Select an option" size="32">
          <SelectContent>
            <SelectItem value="a">Option A</SelectItem>
            <SelectItem value="b">Option B</SelectItem>
            <SelectItem value="c">Option C</SelectItem>
          </SelectContent>
        </Select>
        <div className="grid grid-cols-2 gap-2">
          <Select variant="filled" size="32" defaultValue="earnings" aria-label="Metric">
            <SelectContent>
              <SelectItem value="earnings">Earnings</SelectItem>
              <SelectItem value="payments">Payments</SelectItem>
            </SelectContent>
          </Select>
          <Select variant="filled" size="32" defaultValue="monthly" aria-label="Period">
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Select
          label="With helper"
          placeholder="Select an option"
          helperText="Choose one of the options"
        >
          <SelectContent>
            <SelectItem value="a">Option A</SelectItem>
            <SelectItem value="b">Option B</SelectItem>
            <SelectItem value="c">Option C</SelectItem>
          </SelectContent>
        </Select>
        <Select placeholder="No label" aria-label="Standalone select">
          <SelectContent>
            <SelectItem value="a">Option A</SelectItem>
            <SelectItem value="b">Option B</SelectItem>
          </SelectContent>
        </Select>
        <Select label="Left icon" placeholder="Select an option" leftIcon={<HomeIcon />}>
          <SelectContent>
            <SelectItem value="a">Option A</SelectItem>
            <SelectItem value="b">Option B</SelectItem>
            <SelectItem value="c">Option C</SelectItem>
          </SelectContent>
        </Select>
        <Select label="Rows with leading icons" placeholder="Select a place">
          <SelectContent>
            <SelectItem value="home" leadingIcon={<HomeIcon />}>
              Home
            </SelectItem>
            <SelectItem value="favourite" leadingIcon={<StarIcon />}>
              Favourite
            </SelectItem>
          </SelectContent>
        </Select>
        <Select label="Feature rows (avatar + description)" placeholder="Select a person">
          <SelectContent>
            <SelectItem
              value="jane"
              avatar={<Avatar size={24} fallback="JD" />}
              description="Product designer"
            >
              Jane Doe
            </SelectItem>
            <SelectItem
              value="alex"
              avatar={<Avatar size={24} fallback="AS" />}
              description="Engineer"
            >
              Alex Smith
            </SelectItem>
          </SelectContent>
        </Select>
        <Select
          label="Error"
          placeholder="Select an option"
          error
          errorMessage="This field is required"
        >
          <SelectContent>
            <SelectItem value="a">Option A</SelectItem>
            <SelectItem value="b">Option B</SelectItem>
          </SelectContent>
        </Select>
        <Select label="Disabled" placeholder="Select an option" disabled>
          <SelectContent>
            <SelectItem value="a">Option A</SelectItem>
            <SelectItem value="b">Option B</SelectItem>
          </SelectContent>
        </Select>
        <Select label="With groups" placeholder="Select a category">
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Fruits</SelectLabel>
              <SelectItem value="apple">Apple</SelectItem>
              <SelectItem value="banana">Banana</SelectItem>
              <SelectItem value="mango">Mango</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>Vegetables</SelectLabel>
              <SelectItem value="carrot">Carrot</SelectItem>
              <SelectItem value="broccoli">Broccoli</SelectItem>
              <SelectItem value="spinach">Spinach</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <Select label="With disabled item" placeholder="Select an option">
          <SelectContent>
            <SelectItem value="a">Option A</SelectItem>
            <SelectItem value="b" disabled>
              Option B (disabled)
            </SelectItem>
            <SelectItem value="c">Option C</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

function DropdownMenuDemo() {
  const [selectedCreators, setSelectedCreators] = React.useState<string[]>(["Jane Doe"]);
  const [folders, setFolders] = React.useState(["Photos", "Videos", "Audio", "Documents"]);
  const [reorderOpen, setReorderOpen] = React.useState(false);
  return (
    <div id="dropdownmenu" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Dropdown menu</h2>
      <p className="typography-body-small-14px-regular max-w-xl text-content-secondary">
        Panel width follows label length (at least as wide as the trigger). Short items stay narrow;
        long labels expand the menu.
      </p>
      <div className="flex flex-wrap items-start gap-8">
        <div className="flex flex-col gap-2">
          <span className="typography-description-12px-semibold text-content-secondary">
            Icon trigger, short labels
          </span>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <IconButton
                variant="secondary"
                size="40"
                aria-label="Open menu"
                icon={<MoreVerticalIcon />}
              />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem leadingIcon={<EditIcon className="size-4" />}>
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem leadingIcon={<CopyIcon className="size-4" />}>
                Copy
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem destructive leadingIcon={<TrashBinIcon className="size-4" />}>
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex flex-col gap-2">
          <span className="typography-description-12px-semibold text-content-secondary">
            Row with a trailing action
          </span>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary">Settings</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem
                leadingIcon={<DownloadIcon className="size-4" />}
                trailingAction={
                  <Button asChild size="24" variant="primary">
                    <span>Download</span>
                  </Button>
                }
              >
                Earnings Report
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex flex-col gap-2">
          <span className="typography-description-12px-semibold text-content-secondary">
            Drag-to-reorder with a Done header action
          </span>
          {/* Controlled so the header's Done action can close the menu. */}
          <DropdownMenu open={reorderOpen} onOpenChange={setReorderOpen}>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="40" rightIcon={<ChevronDownIcon />}>
                Reorder folders
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-60">
              <DropdownMenuHeader
                title="All Folders"
                showClose={false}
                actions={
                  <Button size="32" onClick={() => setReorderOpen(false)}>
                    Done
                  </Button>
                }
              />
              <DropdownMenuReorderGroup
                values={folders}
                // `detail` says which item moved and where, for consumers that
                // call a move-to-position API instead of storing the array.
                onReorder={(next, detail) => {
                  console.info("reordered", detail);
                  setFolders(next);
                }}
                aria-label="Reorder folders"
              >
                {folders.map((folder) => (
                  <DropdownMenuReorderItem
                    key={folder}
                    value={folder}
                    dragHandleLabel={`Reorder ${folder}`}
                  >
                    {folder}
                  </DropdownMenuReorderItem>
                ))}
              </DropdownMenuReorderGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex flex-col gap-2">
          <span className="typography-description-12px-semibold text-content-secondary">
            Multi-select with a search header
          </span>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="40" rightIcon={<ChevronDownIcon />}>
                Creators
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuHeader
                type="search"
                title="Creators"
                searchProps={{ autoFocus: true, placeholder: "Search creators" }}
              />
              {["Jane Doe", "Alex Kim", "Sam Patel"].map((name) => (
                <DropdownMenuCheckboxItem
                  key={name}
                  checked={selectedCreators.includes(name)}
                  onCheckedChange={() =>
                    setSelectedCreators((current) =>
                      current.includes(name)
                        ? current.filter((n) => n !== name)
                        : [...current, name],
                    )
                  }
                  onSelect={(event) => event.preventDefault()}
                  helper="12 purchases"
                >
                  {name}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex flex-col gap-2">
          <span className="typography-description-12px-semibold text-content-secondary">
            Button trigger, long label
          </span>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="40" rightIcon={<ChevronDownIcon />}>
                Actions
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem>
                Export selected items as CSV for accounting reconciliation
              </DropdownMenuItem>
              <DropdownMenuItem>Duplicate</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex flex-col gap-2">
          <span className="typography-description-12px-semibold text-content-secondary">
            Grouped
          </span>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="40">
                More
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuLabel position="top">Account</DropdownMenuLabel>
              <DropdownMenuItem leadingIcon={<UserIcon className="size-4" />}>
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem leadingIcon={<SettingsIcon className="size-4" />}>
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Session</DropdownMenuLabel>
              <DropdownMenuItem leadingIcon={<LogoutIcon className="size-4" />}>
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <DropdownMenuHeaderDemo />
        <DropdownMenuSearchHeaderDemo />
        <DropdownMenuRadioDemo />
        <DropdownMenuSize32Demo />
        <DropdownMenuFeatureItemDemo />
      </div>
    </div>
  );
}

function DropdownMenuFeatureItemDemo() {
  return (
    <div className="flex flex-col gap-2">
      <span className="typography-description-12px-semibold text-content-secondary">
        Feature items (avatar + count)
      </span>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary" size="40" rightIcon={<ChevronDownIcon />}>
            Switch account
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-80">
          <DropdownMenuItem
            avatar={<Avatar size={24} fallback="JD" />}
            trailingIcon={<ChevronRightIcon className="size-4" />}
          >
            Jane Doe
          </DropdownMenuItem>
          <DropdownMenuItem
            avatar={<Avatar size={24} fallback="AS" />}
            description="Product designer"
            count="12"
          >
            Alex Smith
          </DropdownMenuItem>
          <DropdownMenuItem leadingIcon={<StarIcon className="size-4" />} count="99+">
            Favourites
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function DropdownMenuHeaderDemo() {
  return (
    <div className="flex flex-col gap-2">
      <span className="typography-description-12px-semibold text-content-secondary">
        With header
      </span>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary" size="40" rightIcon={<ChevronDownIcon />}>
            Sort by
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-72">
          <DropdownMenuHeader title="Sort by" />
          <DropdownMenuItem>Newest first</DropdownMenuItem>
          <DropdownMenuItem>Oldest first</DropdownMenuItem>
          <DropdownMenuItem>Most popular</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function DropdownMenuSearchHeaderDemo() {
  const [query, setQuery] = useState("");
  const items = [
    "Alice Carter",
    "Benjamin Lee",
    "Camila Rivera",
    "Daniel Park",
    "Elena Sokolov",
    "Felix Thompson",
  ];
  const filtered = items.filter((name) => name.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="flex flex-col gap-2">
      <span className="typography-description-12px-semibold text-content-secondary">
        With search header
      </span>
      <DropdownMenu onOpenChange={(open) => !open && setQuery("")}>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary" size="40" rightIcon={<ChevronDownIcon />}>
            Pick a person
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-80">
          <DropdownMenuHeader
            type="search"
            searchProps={{
              value: query,
              onChange: setQuery,
              placeholder: "Search people\u2026",
            }}
          />
          {filtered.length === 0 ? (
            <DropdownMenuLabel position="top">No results</DropdownMenuLabel>
          ) : (
            filtered.map((name) => (
              <DropdownMenuItem key={name} onSelect={(event) => event.preventDefault()}>
                {name}
              </DropdownMenuItem>
            ))
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function DropdownMenuRadioDemo() {
  const [sort, setSort] = useState("newest");
  return (
    <div className="flex flex-col gap-2">
      <span className="typography-description-12px-semibold text-content-secondary">
        Radio group
      </span>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary" size="40" rightIcon={<ChevronDownIcon />}>
            Sort: {sort}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-72">
          <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
            <DropdownMenuRadioItem value="newest" helper="Most recent first">
              Newest
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="oldest" helper="Oldest first">
              Oldest
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="popular" helper="By engagement">
              Most popular
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function DropdownMenuSize32Demo() {
  return (
    <div className="flex flex-col gap-2">
      <span className="typography-description-12px-semibold text-content-secondary">Size 32</span>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary" size="32" rightIcon={<ChevronDownIcon />}>
            Compact
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuItem size="32" leadingIcon={<EditIcon className="size-4" />}>
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem size="32" selected>
            Selected
          </DropdownMenuItem>
          <DropdownMenuItem size="32" disabled>
            Disabled
          </DropdownMenuItem>
          <DropdownMenuItem size="32" destructive leadingIcon={<TrashBinIcon className="size-4" />}>
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function CountDemo() {
  return (
    <div id="count" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Count</h2>
      <div className="flex flex-wrap items-center gap-4">
        <Count value={5} variant="default" />
        <Count value={12} variant="brand" />
        <Count value={8} variant="pink" />
        <Count value={3} variant="info" />
        <Count value={7} variant="success" />
        <Count value={15} variant="warning" />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Count value={9} />
        <Count value={42} />
        <Count value={99} />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Count value={150} max={99} />
        <Count value={1000} max={999} />
      </div>
    </div>
  );
}

const FILTER_MENU_PLATFORMS = [
  { value: "instagram", label: "Instagram" },
  { value: "youtube", label: "YouTube" },
  { value: "tagged", label: "Tagged links" },
] as const;

function FilterMenuDemo() {
  const [platforms, setPlatforms] = useState<(typeof FILTER_MENU_PLATFORMS)[number]["value"][]>([]);
  return (
    <div id="filtermenu" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Filter menu</h2>
      <FilterMenu
        options={FILTER_MENU_PLATFORMS}
        value={platforms}
        onValueChange={setPlatforms}
        contentProps={{ "aria-label": "Platform" }}
      >
        <TableToolbarAction icon={<ChevronDownIcon size={16} />} active={platforms.length > 0}>
          Platform
        </TableToolbarAction>
      </FilterMenu>
    </div>
  );
}

function FilterSheetDemo() {
  const [open, setOpen] = useState(false);
  const [platforms, setPlatforms] = useState<string[]>([]);
  const [draft, setDraft] = useState<string[]>([]);
  return (
    <div id="filtersheet" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Filter sheet</h2>
      <Button
        variant="secondary"
        onClick={() => {
          setDraft(platforms);
          setOpen(true);
        }}
      >
        Platform
      </Button>
      <FilterSheet
        open={open}
        onOpenChange={setOpen}
        title="Platform"
        resetLabel="Reset"
        onReset={() => setDraft([])}
        resetDisabled={draft.length === 0}
        confirmLabel="Confirm"
        onConfirm={() => setPlatforms(draft)}
      >
        <FilterSheetCheckList
          aria-label="Platform"
          options={FILTER_MENU_PLATFORMS}
          value={draft}
          onValueChange={setDraft}
        />
      </FilterSheet>
    </div>
  );
}

function FanFollowerCountDemo() {
  return (
    <div id="fan-follower-count" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Fan &amp; Follower Count</h2>
      <div className="flex flex-wrap items-center gap-8">
        <FanFollowerCount fans={1200} subs={3000} />
        <FanFollowerCount fans={1250000} subs={48900} />
        <FanFollowerCount fans={42} subs={7} />
      </div>

      <div className="flex flex-wrap items-center gap-8">
        <FanFollowerCount fans={1200} showSubs={false} />
        <FanFollowerCount subs={3000} showFans={false} />
      </div>
    </div>
  );
}

const CYCLING_TEXT_STAGES = [
  "Thinking",
  "Reading messages",
  "Drafting reply",
  "Connecting the dots",
  "Almost there",
];

const CYCLING_TEXT_PLACEHOLDERS = [
  "Search creators…",
  "Find a fan…",
  "Look up a transaction…",
  "Browse posts…",
];

function CyclingTextFakePlaceholder() {
  return (
    <div className="w-80 rounded-md border border-border-default bg-background-primary px-3 py-2 text-content-tertiary">
      <CyclingText items={CYCLING_TEXT_PLACEHOLDERS} />
    </div>
  );
}

function CyclingTextDemo() {
  return (
    <div id="cycling-text" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Cycling Text</h2>

      <div className="flex flex-col gap-2">
        <h3 className="typography-header-heading-xs text-content-secondary">Standalone</h3>
        <CyclingText items={CYCLING_TEXT_STAGES} />
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="typography-header-heading-xs text-content-secondary">In a status row</h3>
        <div className="inline-flex items-center gap-2 text-content-tertiary">
          <SpinnerIcon size={24} spin />
          <CyclingText items={CYCLING_TEXT_STAGES} />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="typography-header-heading-xs text-content-secondary">Sized to current</h3>
        <div className="inline-flex items-center gap-2 text-content-tertiary">
          <SpinnerIcon size={24} spin />
          <CyclingText items={CYCLING_TEXT_STAGES} sizing="current" />
          <SpinnerIcon size={24} spin />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="typography-header-heading-xs text-content-secondary">Fake placeholder</h3>
        <CyclingTextFakePlaceholder />
      </div>
    </div>
  );
}

function ChipDemo() {
  return (
    <div id="chip" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Chip</h2>
      <div className="flex flex-wrap items-center gap-3">
        <Chip>Chip</Chip>
        <Chip variant="square">Chip</Chip>
        <Chip variant="dark">Chip</Chip>
        <Chip selected>Chip</Chip>
        <Chip variant="square" selected>
          Chip
        </Chip>
        <Chip disabled>Chip</Chip>
        <Chip variant="square" disabled>
          Chip
        </Chip>
        <Chip variant="dark" disabled>
          Chip
        </Chip>
        <Chip selected disabled>
          Chip
        </Chip>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Chip size="40">Chip</Chip>
        <Chip size="40" variant="square">
          Chip
        </Chip>
        <Chip size="40" variant="dark">
          Chip
        </Chip>
        <Chip size="40" selected>
          Chip
        </Chip>
        <Chip size="40" variant="square" selected>
          Chip
        </Chip>
        <Chip size="40" disabled>
          Chip
        </Chip>
        <Chip size="40" variant="dark" disabled>
          Chip
        </Chip>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Chip onClick={() => {}}>Clickable</Chip>
        <Chip onClick={() => {}} selected>
          Selected
        </Chip>
        <Chip onClick={() => {}} disabled>
          Disabled
        </Chip>
        <Chip onClick={() => {}} variant="square">
          Square
        </Chip>
        <Chip onClick={() => {}} variant="square" selected>
          Selected
        </Chip>
        <Chip onClick={() => {}} variant="dark">
          Dark
        </Chip>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Chip variant="square" dotted>
          New folder
        </Chip>
        <Chip variant="square" dotted onClick={() => {}}>
          New folder
        </Chip>
        <Chip variant="square" size="40" dotted onClick={() => {}}>
          New folder
        </Chip>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Chip leftDot>Chip</Chip>
        <Chip leftDot selected>
          Chip
        </Chip>
        <Chip leftDot variant="dark">
          Chip
        </Chip>
        <Chip leftDot variant="square">
          Chip
        </Chip>
        <Chip leftDot disabled>
          Chip
        </Chip>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Chip leftIcon={<CheckCircleIcon className="size-5" />}>Chip</Chip>
        <Chip rightIcon={<CrossIcon className="size-5" />} onClick={() => {}}>
          Chip
        </Chip>
        <Chip
          leftIcon={<CheckCircleIcon className="size-5" />}
          rightIcon={<CrossIcon className="size-5" />}
        >
          Chip
        </Chip>
        <Chip leftIcon={<CheckCircleIcon className="size-5" />} selected>
          Chip
        </Chip>
        <Chip leftIcon={<CheckCircleIcon className="size-5" />} variant="dark">
          Chip
        </Chip>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Chip notificationLabel="3">Chip</Chip>
        <Chip notificationLabel="99+">Chip</Chip>
        <Chip notificationLabel="3" selected>
          Chip
        </Chip>
        <Chip notificationLabel="3" variant="dark">
          Chip
        </Chip>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Chip
          leftDot
          leftIcon={<CheckCircleIcon className="size-5" />}
          rightIcon={<CrossIcon className="size-5" />}
          notificationLabel="5"
          selected
          onClick={() => {}}
        >
          Full
        </Chip>
        <Chip
          leftDot
          leftIcon={<CheckCircleIcon className="size-5" />}
          rightIcon={<CrossIcon className="size-5" />}
          notificationLabel="5"
          variant="square"
          onClick={() => {}}
        >
          Full
        </Chip>
        <Chip
          leftDot
          leftIcon={<CheckCircleIcon className="size-5" />}
          rightIcon={<CrossIcon className="size-5" />}
          notificationLabel="5"
          variant="dark"
        >
          Full
        </Chip>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Chip
          size="40"
          leftDot
          leftIcon={<CheckCircleIcon className="size-5" />}
          rightIcon={<CrossIcon className="size-5" />}
          notificationLabel="5"
          selected
          onClick={() => {}}
        >
          Full MD
        </Chip>
        <Chip
          size="40"
          leftDot
          leftIcon={<CheckCircleIcon className="size-5" />}
          rightIcon={<CrossIcon className="size-5" />}
          notificationLabel="5"
          variant="square"
          onClick={() => {}}
        >
          Full MD
        </Chip>
        <Chip
          size="40"
          leftDot
          leftIcon={<CheckCircleIcon className="size-5" />}
          rightIcon={<CrossIcon className="size-5" />}
          notificationLabel="5"
          variant="dark"
        >
          Full MD
        </Chip>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Chip
          variant="square"
          size="40"
          leftIcon={
            <img
              src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Ccircle cx='10' cy='10' r='10' fill='%23F7931A'/%3E%3Ctext x='10' y='14' text-anchor='middle' fill='white' font-size='10' font-family='sans-serif'%3E%E2%82%BF%3C/text%3E%3C/svg%3E"
              alt="Bitcoin"
              className="size-5 rounded-full"
            />
          }
          onClick={() => {}}
        >
          Bitcoin
        </Chip>
        <Chip
          variant="square"
          size="40"
          leftIcon={
            <img
              src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Ccircle cx='10' cy='10' r='10' fill='%234285F4'/%3E%3Ctext x='10' y='14' text-anchor='middle' fill='white' font-size='10' font-family='sans-serif'%3EG%3C/text%3E%3C/svg%3E"
              alt="Google Pay"
              className="size-5 rounded-full"
            />
          }
          selected
          onClick={() => {}}
        >
          Google Pay
        </Chip>
        <Chip
          variant="square"
          size="40"
          leftIcon={
            <img
              src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Ccircle cx='10' cy='10' r='10' fill='%23003087'/%3E%3Ctext x='10' y='14' text-anchor='middle' fill='white' font-size='10' font-family='sans-serif'%3EP%3C/text%3E%3C/svg%3E"
              alt="PayPal"
              className="size-5 rounded-full"
            />
          }
          onClick={() => {}}
        >
          PayPal
        </Chip>
        <Chip
          variant="square"
          size="40"
          leftIcon={
            <img
              src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Ccircle cx='10' cy='10' r='10' fill='%23000'/%3E%3Ctext x='10' y='14' text-anchor='middle' fill='white' font-size='10' font-family='sans-serif'%3EA%3C/text%3E%3C/svg%3E"
              alt="Apple Pay"
              className="size-5 rounded-full"
            />
          }
          disabled
        >
          Apple Pay
        </Chip>
      </div>
    </div>
  );
}

function SnackbarDemo() {
  return (
    <div id="snackbar" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Snackbar</h2>
      <div className="max-w-xl space-y-4">
        <Snackbar
          variant="vipEarn"
          icon={<VipBadgeIcon />}
          title="You're killing it! You've earned 1,000pts"
          description="Find out how to redeem them, and earn more..."
          primaryLabel="Redeem points"
          closable
        />
        <Snackbar primaryLabel="Accept" secondaryLabel="Dismiss">
          <span className="typography-body-small-14px-semibold">
            <span>@user.with.username</span> changed their subscription price to <span>$43.99</span>{" "}
            per month
          </span>
        </Snackbar>
        <Snackbar
          variant="welcome"
          title="Welcome to Fanvue 👋"
          description="Let's get you started!"
          primaryLabel="Become a creator"
          secondaryLabel="Discover creators"
        />
      </div>
    </div>
  );
}

function SwitchDemo() {
  return (
    <div id="switch" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Switch</h2>
      <div className="flex flex-wrap items-center gap-4">
        <Switch aria-label="Toggle default" />
        <Switch aria-label="Toggle default checked" defaultChecked />
        <Switch aria-label="Toggle small" size="small" />
        <Switch aria-label="Toggle small checked" size="small" defaultChecked />
        <Switch aria-label="Toggle disabled" disabled />
        <Switch aria-label="Toggle disabled checked" disabled defaultChecked />
        <Switch aria-label="Toggle small disabled" size="small" disabled />
        <Switch aria-label="Toggle small disabled checked" size="small" disabled defaultChecked />
        <Switch aria-label="Toggle xsmall" size="xsmall" />
        <Switch aria-label="Toggle xsmall checked" size="xsmall" defaultChecked />
        <Switch aria-label="Toggle xsmall disabled" size="xsmall" disabled />
        <Switch aria-label="Toggle xsmall disabled checked" size="xsmall" disabled defaultChecked />
      </div>
    </div>
  );
}

function SwitchFieldDemo() {
  return (
    <div id="switchfield" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Switch Field</h2>
      <div className="flex max-w-2xl flex-col gap-4">
        <SwitchField label="Notifications" />
        <SwitchField label="Notifications" defaultChecked />
        <SwitchField label="Notifications" helperText="Receive push notifications" />
        <SwitchField label="Notifications" helperText="Receive push notifications" defaultChecked />
        <SwitchField label="Notifications" infoText="Info text" />
        <SwitchField
          label="Notifications"
          helperText="Receive push notifications"
          infoText="Info text"
        />
        <SwitchField label="Free preview" labelWeight="regular" size="xsmall" defaultChecked />
        <SwitchField
          label="Free preview"
          labelWeight="regular"
          size="xsmall"
          helperText="Fans see this before they pay"
        />
        <SwitchField label="Notifications" orientation="left" />
        <SwitchField label="Notifications" orientation="left" defaultChecked />
        <SwitchField
          label="Notifications"
          orientation="left"
          helperText="Receive push notifications"
        />
        <SwitchField
          label="Notifications"
          orientation="left"
          helperText="Receive push notifications"
          defaultChecked
        />
        <SwitchField label="Notifications" orientation="left" infoText="Info text" />
        <SwitchField
          label="Notifications"
          orientation="left"
          helperText="Receive push notifications"
          infoText="Info text"
        />
        <SwitchField label="Small switch" size="small" />
        <SwitchField label="Small switch" size="small" defaultChecked />
        <SwitchField label="Small switch" size="small" helperText="A smaller variant" />
        <SwitchField label="Small switch" size="small" orientation="left" />
        <SwitchField label="Small switch" size="small" orientation="left" defaultChecked />
        <SwitchField
          label="Small switch"
          size="small"
          orientation="left"
          helperText="A smaller variant"
        />
        <SwitchField label="Disabled" disabled />
        <SwitchField label="Disabled checked" disabled defaultChecked />
        <SwitchField label="Disabled" disabled helperText="This option is not available" />
        <SwitchField label="Disabled" disabled orientation="left" />
        <SwitchField label="Disabled" disabled size="small" />
        <SwitchField label="Disabled" disabled size="small" helperText="Not available" />
      </div>
    </div>
  );
}

function SwitchButtonDemo() {
  return (
    <div id="switchbutton" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Switch Button</h2>
      <div className="flex flex-wrap items-center gap-4">
        <SwitchButton size="40" label="CTA" />
        <SwitchButton size="40" label="CTA" defaultPressed />
        <SwitchButton size="40" label="CTA" disabled />
        <SwitchButton size="40" variant="ai" label="CTA" />
        <SwitchButton size="40" variant="ai" label="CTA" defaultPressed />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <SwitchButton size="32" label="CTA" />
        <SwitchButton size="32" label="CTA" defaultPressed />
        <SwitchButton size="32" variant="ai" label="CTA" defaultPressed />
        <SwitchButton size="24" label="CTA" />
        <SwitchButton size="24" label="CTA" defaultPressed />
        <SwitchButton size="24" variant="ai" label="CTA" defaultPressed />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <SwitchButton size="32" label="Left" showLeftIcon />
        <SwitchButton size="32" label="Right" showRightIcon />
        <SwitchButton size="32" label="Both" showLeftIcon showRightIcon />
      </div>
    </div>
  );
}

function SwitchToggleDemo() {
  return (
    <div id="switchtoggle" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Switch Toggle</h2>
      <div className="flex flex-wrap items-center gap-4">
        <SwitchToggle
          size="24"
          options={[
            { label: "Monthly", value: "monthly" },
            { label: "Yearly", value: "yearly" },
          ]}
        />
        <SwitchToggle
          size="24"
          options={[
            { label: "Monthly", value: "monthly" },
            { label: "Yearly", value: "yearly" },
          ]}
          defaultValue="yearly"
        />
        <SwitchToggle
          size="32"
          options={[
            { label: "Monthly", value: "monthly" },
            { label: "Yearly", value: "yearly" },
          ]}
        />
        <SwitchToggle
          size="32"
          options={[
            { label: "Monthly", value: "monthly" },
            { label: "Yearly", value: "yearly" },
          ]}
          defaultValue="yearly"
        />
        <SwitchToggle
          size="40"
          options={[
            { label: "Monthly", value: "monthly" },
            { label: "Yearly", value: "yearly" },
          ]}
        />
        <SwitchToggle
          size="40"
          options={[
            { label: "Monthly", value: "monthly" },
            { label: "Yearly", value: "yearly" },
          ]}
          defaultValue="yearly"
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <SwitchToggle
          size="24"
          disabled
          options={[
            { label: "On", value: "on" },
            { label: "Off", value: "off" },
          ]}
        />
        <SwitchToggle
          size="24"
          disabled
          defaultValue="off"
          options={[
            { label: "On", value: "on" },
            { label: "Off", value: "off" },
          ]}
        />
        <SwitchToggle
          size="32"
          disabled
          options={[
            { label: "On", value: "on" },
            { label: "Off", value: "off" },
          ]}
        />
        <SwitchToggle
          size="32"
          disabled
          defaultValue="off"
          options={[
            { label: "On", value: "on" },
            { label: "Off", value: "off" },
          ]}
        />
        <SwitchToggle
          size="40"
          disabled
          options={[
            { label: "On", value: "on" },
            { label: "Off", value: "off" },
          ]}
        />
        <SwitchToggle
          size="40"
          disabled
          defaultValue="off"
          options={[
            { label: "On", value: "on" },
            { label: "Off", value: "off" },
          ]}
        />
      </div>
    </div>
  );
}

function DatePickerDemo() {
  return (
    <div id="datepicker" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Date Picker</h2>
      <DatePickerShowcase />
    </div>
  );
}

function DividerDemo() {
  return (
    <div id="divider" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Divider</h2>
      <div className="flex flex-col gap-6">
        <Divider />
        <Divider className="w-1/2" />
        <Divider label="or" />
        <Divider variant="strong" />
        <Divider variant="strong" label="or" />
        <div className="flex h-24 items-center gap-6">
          <Divider orientation="vertical" />
          <Divider orientation="vertical" className="h-1/2" />
        </div>
      </div>
    </div>
  );
}

const TABLE_DEMO_MEDIA =
  "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=112&h=160&fit=crop";

function TableDemo() {
  const [pageMd, setPageMd] = useState(2);
  const [tableQuery, setTableQuery] = useState("");
  const [tablePageSize, setTablePageSize] = useState(10);
  const [pageLg, setPageLg] = useState(1);
  const [tableFilters, setTableFilters] = useState([
    { id: "platform", name: "Platform is", value: "Instagram" },
    { id: "status", name: "Status is", value: "Active" },
  ]);

  return (
    <div id="table" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-h3 mb-4">Table</h2>
      <div className="flex max-w-4xl flex-col gap-12">
        <div>
          <h3 className="typography-body-default-16px-semibold mb-3 text-content-primary">
            Table — condensed
          </h3>
          <TableCard size="condensed" className="max-h-40">
            <TableScrollArea showScrollbar>
              <Table className="min-w-[820px]">
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>Thumbnail</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Purchases</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    {
                      purchases: "$0.00",
                      status: "Active",
                      variant: "green" as const,
                    },
                    {
                      purchases: "$0.00",
                      status: "Active",
                      variant: "green" as const,
                    },
                    {
                      purchases: "$156.25",
                      status: "Inactive",
                      variant: "red" as const,
                    },
                    {
                      purchases: "$0.00",
                      status: "Warning",
                      variant: "gold" as const,
                    },
                  ].map((row, index) => (
                    <TableRow key={`condensed-${row.status}-${index}`}>
                      <TableCell intent="sideLabel">Product Name</TableCell>
                      <TableCell>
                        <TableCellGroup>
                          <TableMediaThumbnail size="32" src={TABLE_DEMO_MEDIA} alt="" />
                          <ChevronDownIcon
                            className="size-4 shrink-0 text-content-primary"
                            aria-hidden
                          />
                        </TableCellGroup>
                      </TableCell>
                      <TableCell>16 May, 01:15 AM</TableCell>
                      <TableCell>$5.99 / month</TableCell>
                      <TableCell>{row.purchases}</TableCell>
                      <TableCell>
                        <Pill variant={row.variant}>{row.status}</Pill>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableScrollArea>
          </TableCard>
        </div>

        <div>
          <h3 className="typography-body-default-16px-semibold mb-3 text-content-primary">
            Table — default (v2)
          </h3>
          <TableToolbar
            className="mb-2"
            search={
              <TableToolbarSearch
                value={tableQuery}
                onValueChange={setTableQuery}
                placeholder="Search"
                clearLabel="Clear search"
                filters={tableFilters.map((filter) => ({
                  ...filter,
                  removeLabel: `Remove ${filter.name} filter`,
                  onRemove: () =>
                    setTableFilters((current) => current.filter((f) => f.id !== filter.id)),
                }))}
                formatHiddenFilters={(count) => `${count} more filters`}
                clearFiltersLabel="Clear all"
                onClearFilters={() => setTableFilters([])}
                filterOptions={[
                  { id: "platform", label: "Platform", value: "Instagram", onSelect: () => {} },
                  { id: "status", label: "Status", value: "Active", onSelect: () => {} },
                ]}
              />
            }
          >
            <TableToolbarAction>All</TableToolbarAction>
            <TableToolbarButton>Create New</TableToolbarButton>
          </TableToolbar>
          <TableCard>
            <TableScrollArea>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead intent="checkbox">
                      <Checkbox size="16" aria-label="Select all rows" />
                    </TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Preview</TableHead>
                    <TableHead>Channel</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {["Feb 18, 2025, 4:19 PM", "Feb 17, 2025, 2:00 PM", "Feb 16, 2025, 9:30 AM"].map(
                    (date) => (
                      <TableRow key={date} interactive>
                        <TableCell intent="checkbox">
                          <Checkbox size="16" aria-label={`Select row ${date}`} />
                        </TableCell>
                        <TableCell>
                          <TableRowLink href="#table">{date}</TableRowLink>
                        </TableCell>
                        <TableCell intent="multiline">
                          <TableLineClamp>
                            Placeholder description.{" "}
                            <button type="button" className="typography-body-small-14px-semibold">
                              Read more
                            </button>
                          </TableLineClamp>
                        </TableCell>
                        <TableCell>
                          <TableCellGroup>
                            <TableMediaThumbnail src={TABLE_DEMO_MEDIA} alt="" />
                            <span>5</span>
                            <ChevronDownIcon className="size-5 shrink-0" aria-hidden />
                          </TableCellGroup>
                        </TableCell>
                        <TableCell>
                          <TableCellGroup>
                            <span
                              className="inline-block size-5 shrink-0 rounded bg-gradient-to-br from-pink-500 via-purple-500 to-orange-400"
                              aria-hidden
                            />
                            <span>5</span>
                            <ChevronDownIcon className="size-5 shrink-0" aria-hidden />
                          </TableCellGroup>
                        </TableCell>
                        <TableCell>
                          <TableStatusDot aria-hidden />
                        </TableCell>
                      </TableRow>
                    ),
                  )}
                </TableBody>
              </Table>
            </TableScrollArea>
            <TableCardPagination
              page={pageMd}
              pageCount={5}
              onPageChange={setPageMd}
              pageSize={tablePageSize}
              pageSizeOptions={[10, 25, 50]}
              onPageSizeChange={setTablePageSize}
            />
          </TableCard>
        </div>

        <div>
          <h3 className="typography-body-default-16px-semibold mb-3 text-content-primary">
            Row actions and long text — comfortable
          </h3>
          <TableCard size="comfortable">
            <TableScrollArea>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Note</TableHead>
                    <TableHead aria-label="Actions" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell nowrap>Main link</TableCell>
                    <TableCell nowrap>
                      <TableTruncatedText>
                        Weekend special: 50% off my full gallery for the next 24 hours
                      </TableTruncatedText>
                    </TableCell>
                    <TableCell nowrap>
                      <TableRowButton leftIcon={<CopyIcon filled />}>Copy</TableRowButton>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell nowrap>Trial</TableCell>
                    <TableCell nowrap>
                      <TableTruncatedText>Short note</TableTruncatedText>
                    </TableCell>
                    <TableCell nowrap>
                      <TableRowButton leftIcon={<CopyIcon filled />}>Copy</TableRowButton>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableScrollArea>
          </TableCard>
        </div>

        <div>
          <h3 className="typography-body-default-16px-semibold mb-3 text-content-primary">
            Table — lg
          </h3>
          <TableCard size="lg">
            <TableScrollArea>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead intent="checkbox">
                      <Checkbox size="16" aria-label="Select all" />
                    </TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Media</TableHead>
                    <TableHead>Label</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell intent="checkbox">
                      <Checkbox size="16" aria-label="Select row" />
                    </TableCell>
                    <TableCell>Sample row</TableCell>
                    <TableCell>
                      <TableMediaThumbnail src={TABLE_DEMO_MEDIA} alt="" align="center" />
                    </TableCell>
                    <TableCell>
                      <Badge variant="info">Badge</Badge>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableScrollArea>
            <TableCardPagination
              page={pageLg}
              pageCount={5}
              onPageChange={setPageLg}
              pageSize={tablePageSize}
              pageSizeOptions={[10, 25, 50]}
              onPageSizeChange={setTablePageSize}
            />
          </TableCard>
        </div>

        <div>
          <h3 className="typography-body-default-16px-semibold mb-3 text-content-primary">
            Cell variants
          </h3>
          <TableCard>
            <TableScrollArea>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead intent="leading">Variant</TableHead>
                    <TableHead>Example</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell intent="sideLabel">Checkbox</TableCell>
                    <TableCell>
                      <Checkbox size="16" aria-label="Demo row select" />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell intent="sideLabel">Text</TableCell>
                    <TableCell>Cell</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell intent="sideLabel">Cell + info</TableCell>
                    <TableCell intent="stacked">
                      <TableCellContent primary="Cell" secondary="Secondary line" />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell intent="sideLabel">Cell + info (legacy)</TableCell>
                    <TableCell intent="stacked">
                      <TableStackedText title="Cell" subtitle="Secondary line" />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell intent="sideLabel">Sortable header</TableCell>
                    <TableCell>
                      <TableSortLabel direction="asc">Title</TableSortLabel>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell intent="sideLabel">Chip</TableCell>
                    <TableCell cellVariant="chip">
                      <Chip>Chip</Chip>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell intent="sideLabel">Chip + chevron</TableCell>
                    <TableCell cellVariant="chip">
                      <TableCellGroup>
                        <Chip>Chip</Chip>
                        <ChevronDownIcon className="size-5 shrink-0" aria-hidden />
                      </TableCellGroup>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell intent="sideLabel">Badge</TableCell>
                    <TableCell>
                      <Badge variant="info">Badge</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell intent="sideLabel">Badge + chevron</TableCell>
                    <TableCell>
                      <TableCellGroup>
                        <Badge variant="info">Badge</Badge>
                        <ChevronDownIcon className="size-5 shrink-0" aria-hidden />
                      </TableCellGroup>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell intent="sideLabel">Pill + progress</TableCell>
                    <TableCell cellVariant="pillProgress">
                      <TablePillProgressLayout>
                        <Badge variant="special">Sending</Badge>
                        <TableProgressTrack value={40} />
                      </TablePillProgressLayout>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell intent="sideLabel">Avatar</TableCell>
                    <TableCell>
                      <Avatar src={TABLE_DEMO_MEDIA} alt="" fallback="U" size={24} />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell intent="sideLabel">Media</TableCell>
                    <TableCell>
                      <TableMediaThumbnail src={TABLE_DEMO_MEDIA} alt="" />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell intent="sideLabel">Media blurred</TableCell>
                    <TableCell>
                      <TableMediaThumbnail src={TABLE_DEMO_MEDIA} alt="" blurred />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell intent="sideLabel">Icon</TableCell>
                    <TableCell>
                      <span
                        className="inline-flex size-5 rounded bg-gradient-to-br from-pink-500 via-purple-500 to-orange-400"
                        aria-hidden
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell intent="sideLabel">Share</TableCell>
                    <TableCell>
                      <ShareIcon className="size-5" aria-hidden />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell intent="sideLabel">More</TableCell>
                    <TableCell>
                      <TableCellGroup>
                        <MoreIcon className="size-5" aria-hidden />
                        <MoreVerticalIcon className="size-5" aria-hidden />
                      </TableCellGroup>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell intent="sideLabel">Button</TableCell>
                    <TableCell>
                      <Button variant="secondary" size="32">
                        Add
                      </Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableScrollArea>
          </TableCard>
        </div>
      </div>
    </div>
  );
}

function TabsDemo() {
  return (
    <div id="tabs" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Tabs</h2>
      <div className="flex flex-wrap items-start gap-8">
        <Tabs defaultValue="tab1">
          <TabsList>
            <TabsTrigger value="tab1">Photos</TabsTrigger>
            <TabsTrigger value="tab2">Videos</TabsTrigger>
            <TabsTrigger value="tab3">Posts</TabsTrigger>
          </TabsList>
          <TabsContent value="tab1">
            <p className="pt-4 text-neutral-alphas-400 text-sm">Photos content</p>
          </TabsContent>
          <TabsContent value="tab2">
            <p className="pt-4 text-neutral-alphas-400 text-sm">Videos content</p>
          </TabsContent>
          <TabsContent value="tab3">
            <p className="pt-4 text-neutral-alphas-400 text-sm">Posts content</p>
          </TabsContent>
        </Tabs>
        <TabsListSkeleton>
          <Skeleton variant="rounded" width={40} height={32} className="rounded-full" />
          <Skeleton variant="rounded" width={96} height={32} className="rounded-full" />
        </TabsListSkeleton>
        <Tabs defaultValue="all">
          <TabsList appearance="pill" aria-label="Categories">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="promotions">Promotions</TabsTrigger>
          </TabsList>
        </Tabs>
        <Tabs defaultValue="tab1">
          <TabsList>
            <TabsTrigger value="tab1">Active</TabsTrigger>
            <TabsTrigger value="tab2">Normal</TabsTrigger>
            <TabsTrigger value="tab3" disabled>
              Disabled
            </TabsTrigger>
          </TabsList>
          <TabsContent value="tab1">
            <p className="pt-4 text-neutral-alphas-400 text-sm">Active tab content</p>
          </TabsContent>
          <TabsContent value="tab2">
            <p className="pt-4 text-neutral-alphas-400 text-sm">Normal tab content</p>
          </TabsContent>
        </Tabs>
        <Tabs defaultValue="t">
          <TabsList>
            <TabsTrigger value="t">Tab</TabsTrigger>
          </TabsList>
          <TabsContent value="t">
            <p className="pt-4 text-neutral-alphas-400 text-sm">Single tab content</p>
          </TabsContent>
        </Tabs>
        <Tabs defaultValue="t">
          <TabsList>
            <TabsTrigger value="t" disabled>
              Tab
            </TabsTrigger>
          </TabsList>
          <TabsContent value="t">
            <p className="pt-4 text-neutral-alphas-400 text-sm">Disabled tab content</p>
          </TabsContent>
        </Tabs>
        <Tabs defaultValue="other">
          <TabsList>
            <TabsTrigger value="t">Tab</TabsTrigger>
          </TabsList>
          <TabsContent value="t">
            <p className="pt-4 text-neutral-alphas-400 text-sm">Inactive tab content</p>
          </TabsContent>
        </Tabs>
        <Tabs defaultValue="other">
          <TabsList>
            <TabsTrigger value="t" disabled>
              Tab
            </TabsTrigger>
          </TabsList>
          <TabsContent value="t">
            <p className="pt-4 text-neutral-alphas-400 text-sm">Disabled inactive tab content</p>
          </TabsContent>
        </Tabs>
        <Tabs defaultValue="tab1">
          <TabsList alignLeft>
            <TabsTrigger value="tab1">Photos</TabsTrigger>
            <TabsTrigger value="tab2">Videos</TabsTrigger>
            <TabsTrigger value="tab3">Posts</TabsTrigger>
          </TabsList>
          <TabsContent value="tab1">
            <p className="pt-4 text-neutral-400 text-sm">Align left</p>
          </TabsContent>
        </Tabs>
        <Tabs defaultValue="tab1">
          <TabsList alignLeft="md">
            <TabsTrigger value="tab1">App Store</TabsTrigger>
            <TabsTrigger value="tab2">My apps</TabsTrigger>
            <TabsTrigger value="tab3">Builder</TabsTrigger>
          </TabsList>
          <TabsContent value="tab1">
            <p className="pt-4 text-neutral-400 text-sm">Align left (responsive)</p>
          </TabsContent>
        </Tabs>
        <div className="flex w-full flex-col gap-2">
          <p className="typography-body-small-14px-semibold text-content-tertiary">Hug</p>
          <Tabs defaultValue="tab1">
            <TabsList variant="hug">
              <TabsTrigger value="tab1">Photos</TabsTrigger>
              <TabsTrigger value="tab2">Videos</TabsTrigger>
              <TabsTrigger value="tab3">Posts</TabsTrigger>
            </TabsList>
            <TabsContent value="tab1">
              <p className="pt-4 text-neutral-alphas-400 text-sm">
                List sizes to content — does not stretch
              </p>
            </TabsContent>
          </Tabs>
        </div>
        <div className="flex w-full flex-col gap-2">
          <p className="typography-body-small-14px-semibold text-content-tertiary">Fill</p>
          <Tabs defaultValue="tab1">
            <TabsList variant="fill">
              <TabsTrigger value="tab1">Photos</TabsTrigger>
              <TabsTrigger value="tab2">Videos</TabsTrigger>
              <TabsTrigger value="tab3">Posts</TabsTrigger>
            </TabsList>
            <TabsContent value="tab1">
              <p className="pt-4 text-neutral-alphas-400 text-sm">
                Tabs stretch to fill full container width
              </p>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

function SliderDemo() {
  return (
    <div id="slider" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Slider</h2>
      <SliderShowcase />
    </div>
  );
}

function PaginationDemo() {
  return (
    <div id="pagination" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Pagination</h2>
      <PaginationShowcase />
    </div>
  );
}

function PageSelectorShowcase() {
  const [page, setPage] = useState(1);
  const [loopPage, setLoopPage] = useState(1);

  return (
    <div className="flex flex-col items-start gap-6">
      <PageSelector totalPages={3} currentPage={page} onPageChange={setPage} />
      <PageSelector loop totalPages={3} currentPage={loopPage} onPageChange={setLoopPage} />
      <PageSelector totalPages={3} currentPage={2} disabled />
    </div>
  );
}

function PageSelectorDemo() {
  return (
    <div id="pageselector" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Page Selector</h2>
      <PageSelectorShowcase />
    </div>
  );
}

function RatingSummaryDemo() {
  return (
    <div id="ratingsummary" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Rating Summary</h2>
      <div className="flex max-w-md flex-col gap-8">
        <RatingSummary
          distribution={[
            { rating: 5, count: 300 },
            { rating: 4, count: 20 },
            { rating: 3, count: 20 },
            { rating: 2, count: 10 },
            { rating: 1, count: 0 },
          ]}
        />
        <RatingSummary
          averageRating={4.3}
          distribution={[
            { rating: 5, count: 18420 },
            { rating: 4, count: 7310 },
            { rating: 3, count: 1290 },
            { rating: 2, count: 540 },
            { rating: 1, count: 880 },
          ]}
        />
      </div>
    </div>
  );
}

function ReviewCardDemo() {
  const body =
    "Easily plan and organize your content with this app. Streamline your scheduling and management tasks to focus on what you do best — creating.";
  return (
    <div id="reviewcard" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Review Card</h2>
      <div className="flex max-w-md flex-col gap-6">
        <ReviewCard rating={5} author="@jane_doe" title="A great app to start!">
          {body}
        </ReviewCard>
        <Divider />
        <ReviewCard rating={4} author="@sam_smith" title="Really useful">
          {body}
        </ReviewCard>
        <Divider />
        <ReviewCard rating={3} author="@alex_p" title="Does the job">
          {body}
        </ReviewCard>
      </div>
    </div>
  );
}

function ProfileStatusDemo() {
  return (
    <div id="profile-status" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Profile Status</h2>
      <div className="flex flex-wrap items-center gap-8">
        <div className="flex items-center gap-3">
          <ProfileStatus active size="sm" />
          <ProfileStatus active size="md" />
          <span className="typography-description-12px-regular">Active</span>
        </div>
        <div className="flex items-center gap-3">
          <ProfileStatus active={false} size="sm" />
          <ProfileStatus active={false} size="md" />
          <span className="typography-description-12px-regular">Inactive</span>
        </div>
      </div>
    </div>
  );
}

function PopoverDemo() {
  return (
    <div id="popover" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Popover</h2>
      <div className="flex gap-4">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="secondary">Open popover</Button>
          </PopoverTrigger>
          <PopoverContent aria-label="Example">
            <div className="typography-body-small-14px-regular flex w-64 flex-col gap-2 p-2">
              <p>Any content can sit inside a popover.</p>
              <PopoverClose asChild>
                <Button variant="secondary" size="32">
                  Close
                </Button>
              </PopoverClose>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}

function ProgressBarDemo() {
  return (
    <div id="progressbar" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Progress Bar</h2>
      <div className="flex max-w-md flex-col gap-6">
        {/* V2 Brand / Mono */}
        <ProgressBar value={60} variant="brand" />
        <ProgressBar value={60} variant="mono" />
        <ProgressBar value={60} size="small" variant="brand" />
        <ProgressBar value={60} size="small" variant="mono" />

        {/* V2 stepped progress */}
        <ProgressBarSteps steps={4} value={1} variant="brand" />
        <ProgressBarSteps steps={4} value={2} variant="mono" />
        <ProgressBarSteps steps={6} value={3} size="small" variant="brand" />
        <ProgressBarSteps steps={7} value={2} size="thin" variant="stepProgress" />

        {/* Default variant — color-coded by value */}
        <ProgressBar value={20} />
        <ProgressBar value={60} />
        <ProgressBar value={100} />

        {/* Generic variant — always green */}
        <ProgressBar value={20} variant="generic" />
        <ProgressBar value={60} variant="generic" />
        <ProgressBar value={100} variant="generic" />

        {/* Small size */}
        <ProgressBar value={20} size="small" />
        <ProgressBar value={60} size="small" />
        <ProgressBar value={100} size="small" />

        {/* Small + generic */}
        <ProgressBar value={50} size="small" variant="generic" />

        {/* Neutral variant — always white */}
        <div className="rounded-xs bg-neutral-alphas-800 p-4">
          <div className="flex flex-col gap-6">
            <ProgressBar value={20} variant="neutral" />
            <ProgressBar value={60} variant="neutral" />
            <ProgressBar value={80} variant="neutral" size="small" />
          </div>
        </div>

        {/* With title */}
        <ProgressBar value={75} title="Profile completeness" />
        <ProgressBar value={30} title="Upload progress" />

        {/* With showCompletion */}
        <ProgressBar value={25} showCompletion />
        <ProgressBar value={65} showCompletion />
        <ProgressBar value={100} showCompletion />

        {/* Small with showCompletion */}
        <ProgressBar value={45} size="small" showCompletion />

        {/* Generic with showCompletion */}
        <ProgressBar value={70} variant="generic" showCompletion />

        {/* With stepsLabel */}
        <ProgressBar value={50} stepsLabel="4/8 steps" />
        <ProgressBar value={100} stepsLabel="8/8 steps" />

        {/* Title + showCompletion + stepsLabel (full header) */}
        <ProgressBar value={37} title="Verification" showCompletion stepsLabel="3/8 steps" />
        <ProgressBar value={100} title="Verification" showCompletion stepsLabel="8/8 steps" />

        {/* With helperLeft / helperRight */}
        <ProgressBar value={50} helperLeft="50% complete" helperRight="5 of 10" />
        <ProgressBar value={80} helperRight="Almost there!" />

        {/* With leftIcon */}
        <ProgressBar
          value={60}
          leftIcon={<InfoCircleIcon className="size-5" />}
          helperLeft="Keep going"
        />
        <ProgressBar
          value={100}
          leftIcon={<CheckCircleIcon className="size-5" />}
          helperLeft="Completed"
          helperRight="All done"
        />

        {/* Full kitchen sink — default variant */}
        <ProgressBar
          value={62}
          title="Profile setup"
          showCompletion
          stepsLabel="5/8 steps"
          leftIcon={<InfoCircleIcon className="size-5" />}
          helperLeft="Complete your profile"
          helperRight="3 remaining"
        />

        {/* Full kitchen sink — generic variant */}
        <ProgressBar
          value={85}
          variant="generic"
          title="Storage used"
          showCompletion
          stepsLabel="8.5/10 GB"
          leftIcon={<WarningTriangleIcon className="size-5" />}
          helperLeft="Running low"
          helperRight="Upgrade plan"
        />

        {/* Full kitchen sink — small size */}
        <ProgressBar
          value={40}
          size="small"
          title="Level progress"
          showCompletion
          stepsLabel="Level 4"
          leftIcon={<FlameIcon className="size-5" />}
          helperLeft="Keep it up!"
          helperRight="60 XP to go"
        />
      </div>
    </div>
  );
}

function StepperDemo() {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <div id="stepper" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Stepper</h2>

      <div className="flex max-w-2xl flex-col gap-8">
        <div className="flex flex-col gap-2">
          <p className="typography-description-12px-semibold text-content-secondary">
            3 steps (interactive)
          </p>
          <Stepper
            activeStep={activeStep}
            steps={[
              { title: "Account", description: "Create account" },
              { title: "Profile", description: "Set up profile" },
              { title: "Review", description: "Final review" },
            ]}
          />
          <div className="mt-2 flex gap-2">
            <Button
              size="32"
              variant="tertiary"
              disabled={activeStep === 0}
              onClick={() => setActiveStep((prev) => prev - 1)}
            >
              Back
            </Button>
            <Button
              size="32"
              variant="tertiary"
              disabled={activeStep === 3}
              onClick={() => setActiveStep((prev) => prev + 1)}
            >
              Next
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <p className="typography-description-12px-semibold text-content-secondary">5 steps</p>
          <Stepper
            activeStep={2}
            steps={[
              { title: "Account", description: "Create account" },
              { title: "Profile", description: "Set up profile" },
              { title: "Verify", description: "Verify identity" },
              { title: "Payment", description: "Add payment" },
              { title: "Review", description: "Final review" },
            ]}
          />
        </div>

        <div className="flex flex-col gap-2">
          <p className="typography-description-12px-semibold text-content-secondary">Sizes</p>
          <div className="flex flex-col gap-6">
            <Stepper
              activeStep={1}
              size="sm"
              steps={[
                { title: "Small", description: "Step 1" },
                { title: "Active", description: "Step 2" },
                { title: "Upcoming", description: "Step 3" },
              ]}
            />
            <Stepper
              activeStep={1}
              size="md"
              steps={[
                { title: "Medium", description: "Step 1" },
                { title: "Active", description: "Step 2" },
                { title: "Upcoming", description: "Step 3" },
              ]}
            />
            <Stepper
              activeStep={1}
              size="lg"
              steps={[
                { title: "Large", description: "Step 1" },
                { title: "Active", description: "Step 2" },
                { title: "Upcoming", description: "Step 3" },
              ]}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <p className="typography-description-12px-semibold text-content-secondary">
            StepperStep standalone
          </p>
          <div className="flex items-start gap-6">
            <StepperStep state="completed" stepNumber={1} title="Completed" description="Done" />
            <StepperStep state="active" stepNumber={2} title="Active" description="In progress" />
            <StepperStep
              state="upcoming"
              stepNumber={3}
              title="Upcoming"
              description="Not started"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function OptionCarouselDemo() {
  return (
    <div id="optioncarousel" className="flex max-w-sm scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Option Carousel</h2>
      <OptionCarousel title="Gym set">
        {["1534438327276-14e5300c3a48", "1571019613454-1cb2f99b2d8b"].map((id, i) => (
          <img
            key={id}
            src={`https://images.unsplash.com/photo-${id}?w=480&h=480&fit=crop`}
            alt={`Option ${i + 1}`}
            className="size-60 object-cover"
          />
        ))}
      </OptionCarousel>
    </div>
  );
}

function MobileStepperDemo() {
  const [activeStep, setActiveStep] = useState(0);
  const steps = 6;

  return (
    <div id="mobilestepper" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Mobile Stepper</h2>
      <div className="flex max-w-md flex-col gap-6">
        {/* Dots variant */}
        <MobileStepper
          steps={steps}
          activeStep={activeStep}
          variant="dots"
          backButton={
            <Button
              size="32"
              variant="tertiary"
              disabled={activeStep === 0}
              onClick={() => setActiveStep((prev) => prev - 1)}
            >
              Back
            </Button>
          }
          nextButton={
            <Button
              size="32"
              variant="tertiary"
              disabled={activeStep === steps - 1}
              onClick={() => setActiveStep((prev) => prev + 1)}
            >
              Next
            </Button>
          }
        />

        {/* Progress variant */}
        <MobileStepper
          steps={steps}
          activeStep={activeStep}
          variant="progress"
          backButton={
            <Button
              size="32"
              variant="tertiary"
              disabled={activeStep === 0}
              onClick={() => setActiveStep((prev) => prev - 1)}
            >
              Back
            </Button>
          }
          nextButton={
            <Button
              size="32"
              variant="tertiary"
              disabled={activeStep === steps - 1}
              onClick={() => setActiveStep((prev) => prev + 1)}
            >
              Next
            </Button>
          }
        />

        {/* Text variant */}
        <MobileStepper
          steps={steps}
          activeStep={activeStep}
          variant="text"
          backButton={
            <Button
              size="32"
              variant="tertiary"
              disabled={activeStep === 0}
              onClick={() => setActiveStep((prev) => prev - 1)}
            >
              Back
            </Button>
          }
          nextButton={
            <Button
              size="32"
              variant="tertiary"
              disabled={activeStep === steps - 1}
              onClick={() => setActiveStep((prev) => prev + 1)}
            >
              Next
            </Button>
          }
        />
      </div>
    </div>
  );
}

function TooltipDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div id="tooltip" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Tooltip</h2>
      <TooltipProvider>
        <div className="flex flex-col gap-8">
          {/* Controlled */}
          {/*
          Controlled Tooltip Example
          Demonstrates programmatically controlling tooltip open/close state.
        */}
          <div className="flex items-center gap-4">
            {(() => {
              return (
                <>
                  <Tooltip open={open} onOpenChange={setOpen}>
                    <TooltipTrigger asChild>
                      <Button
                        variant="secondary"
                        size="32"
                        onMouseEnter={() => setOpen(true)}
                        onMouseLeave={() => setOpen(false)}
                        onFocus={() => setOpen(true)}
                        onBlur={() => setOpen(false)}
                      >
                        Hover/focus me (controlled)
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      This tooltip is <span className="font-semibold">controlled</span> via state.
                    </TooltipContent>
                  </Tooltip>
                  <Button
                    variant="tertiary"
                    size="32"
                    onClick={() => setOpen((prev) => !prev)}
                    aria-pressed={open}
                  >
                    {open ? "Hide Tooltip" : "Show Tooltip"}
                  </Button>
                </>
              );
            })()}
          </div>
          {/* Simple tooltip */}
          <div className="flex flex-wrap items-center gap-4">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="secondary" size="32">
                  Top (default)
                </Button>
              </TooltipTrigger>
              <TooltipContent>Tooltip with arrow</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="secondary" size="32">
                  No arrow
                </Button>
              </TooltipTrigger>
              <TooltipContent>Tooltip without arrow</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="secondary" size="32">
                  Right
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">Tooltip on right</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="secondary" size="32">
                  Left
                </Button>
              </TooltipTrigger>
              <TooltipContent side="left">Tooltip on left</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="secondary" size="32">
                  Bottom
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">Tooltip on bottom</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <IconButton variant="tertiary" icon={<InfoCircleIcon />} aria-label="Info" />
              </TooltipTrigger>
              <TooltipContent>More information about this feature</TooltipContent>
            </Tooltip>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="secondary" size="32">
                  top-start
                </Button>
              </TooltipTrigger>
              <TooltipContent placement="top-start">placement="top-start"</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="secondary" size="32">
                  top-end
                </Button>
              </TooltipTrigger>
              <TooltipContent placement="top-end">placement="top-end"</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="secondary" size="32">
                  bottom-start
                </Button>
              </TooltipTrigger>
              <TooltipContent placement="bottom-start">placement="bottom-start"</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="secondary" size="32">
                  bottom-end
                </Button>
              </TooltipTrigger>
              <TooltipContent placement="bottom-end">placement="bottom-end"</TooltipContent>
            </Tooltip>
          </div>
        </div>
      </TooltipProvider>
    </div>
  );
}

function ImageChoiceTileDemo() {
  const [look, setLook] = useState("look-1");
  return (
    <div id="image-choice-tile" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">ImageChoiceTile</h2>
      <RadioGroup
        aria-label="Looks"
        className="grid w-90.25 grid-cols-2 gap-2"
        value={look}
        onValueChange={setLook}
      >
        {[
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
          "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=400&fit=crop",
        ].map((src, index) => (
          <ImageChoiceTile
            key={src}
            value={`look-${index + 1}`}
            label={`Look ${index + 1}`}
            image={<img src={src} alt="" />}
          />
        ))}
      </RadioGroup>
      <RadioGroup aria-label="Hair colour" defaultValue="brown" className="flex gap-2">
        <ImageChoiceTile shape="swatch" value="any" label="Any" image={<RepeatIcon />} />
        <ImageChoiceTile
          shape="swatch"
          value="brown"
          label="Brown"
          image={
            <img
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop"
              alt=""
            />
          }
        />
      </RadioGroup>
      <RadioGroup aria-label="Body type" defaultValue="slim" className="flex gap-1">
        <ImageChoiceTile shape="photo" value="any" label="Any" image={<RepeatIcon />} />
        <ImageChoiceTile
          shape="photo"
          value="slim"
          label="Slim"
          image={
            <img
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=250&fit=crop"
              alt=""
            />
          }
        />
      </RadioGroup>
    </div>
  );
}

function InfoBoxDemo() {
  return (
    <div id="infobox" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">InfoBox</h2>
      <div className="flex flex-wrap items-center gap-4">
        <InfoBox>
          <InfoBoxTrigger asChild>
            <Button variant="secondary" size="32">
              Infobox
            </Button>
          </InfoBoxTrigger>
          <InfoBoxContent heading="Title">Info text</InfoBoxContent>
        </InfoBox>
        <InfoBox>
          <InfoBoxTrigger asChild>
            <Button variant="secondary" size="32">
              With icon
            </Button>
          </InfoBoxTrigger>
          <InfoBoxContent
            side="right"
            icon={<InfoCircleIcon className="text-content-primary-inverted" />}
            heading="Title"
          >
            Info text
          </InfoBoxContent>
        </InfoBox>
        <InfoBox>
          <InfoBoxTrigger asChild>
            <Button variant="secondary" size="32">
              With actions
            </Button>
          </InfoBoxTrigger>
          <InfoBoxContent
            side="bottom"
            heading="Title"
            primaryAction={{ label: "OK", onClick: () => console.log("OK") }}
            secondaryAction={{
              label: "Dismiss",
              onClick: () => console.log("Dismiss"),
            }}
          >
            Info text with a longer description that wraps across multiple lines.
          </InfoBoxContent>
        </InfoBox>
        <InfoBox>
          <InfoBoxTrigger asChild>
            <IconButton variant="tertiary" icon={<InfoCircleIcon />} aria-label="Info" />
          </InfoBoxTrigger>
          <InfoBoxContent
            icon={<InfoCircleIcon className="text-content-primary-inverted" />}
            heading="Title"
            primaryAction={{ label: "OK", onClick: () => console.log("OK") }}
            secondaryAction={{
              label: "Dismiss",
              onClick: () => console.log("Dismiss"),
            }}
          >
            Info text
          </InfoBoxContent>
        </InfoBox>
      </div>
    </div>
  );
}

function AudioUploadDemo() {
  return (
    <div id="audioupload" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Audio Upload</h2>
      <AudioUpload
        className="w-80"
        onFilesAccepted={(files) => console.log("Accepted:", files)}
        onRecordingComplete={(blob, duration) => console.log("Recording:", blob, duration)}
      />
      <AudioUpload
        className="w-80"
        allowRecording={false}
        onFilesAccepted={(files) => console.log("Accepted:", files)}
      />
      <AudioUpload className="w-80" disabled />
      <AudioUpload
        className="w-80"
        uploadTitle="Drop your audio here"
        uploadDescription="MP3, WAV, OGG — max 5MB"
        separatorText="or alternatively"
        recordButtonLabel="Use microphone"
        maxFileSize={5 * 1024 * 1024}
      />
      <AudioUpload
        className="w-80"
        maxFiles={7}
        uploadDescription="Audio files only, up to 10MB each (max 7 files)"
      />
      <AudioUpload className="w-80" maxRecordingDuration={10} />
    </div>
  );
}

function VoiceNoteDemo() {
  const [playing, setPlaying] = useState(false);

  return (
    <div id="voicenote" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Voice Note</h2>
      <div className="flex max-w-[420px] flex-col gap-4">
        <VoiceNote variant="flat" time="0:05" />
        <VoiceNote time="0:05" />
        <VoiceNote progress={0.4} playing time="0:02" />
        <VoiceNote size="small" progress={0.4} playing time="0:02" />
        <VoiceNote fileName="audio_name.mp4" time="0:05" />
        <VoiceNote showRemove time="0:05" onRemove={() => console.log("remove")} />
        <VoiceNote src="https://example.com/voice-note.mp3" duration={24} />
        <VoiceNote
          playing={playing}
          progress={playing ? 0.6 : undefined}
          time={playing ? "0:03" : "0:05"}
          onPlayPause={setPlaying}
        />
      </div>
      <div className="max-w-[420px] rounded-md bg-surface-primary-inverted p-4">
        <VoiceNote negative progress={0.4} playing time="0:02" />
      </div>
    </div>
  );
}

function InlineEditDemo() {
  const [folderName, setFolderName] = useState("New folder");
  const [folders, setFolders] = useState(["Inbox", "Drafts", "Sent"]);

  return (
    <div id="inlineedit" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Inline Edit</h2>
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <InlineEdit value={folderName} onSubmit={setFolderName} />
          <InlineEdit size="32" value={folderName} onSubmit={setFolderName} />
          <InlineEdit value="Locked folder" onSubmit={() => {}} disabled />
          <InlineEdit
            value={folderName}
            onSubmit={setFolderName}
            leftIcon={<PlusIcon className="size-4" />}
          />
        </div>
        <div className="flex flex-col gap-2">
          {folders.map((name, index) => (
            <InlineEdit
              key={index}
              value={name}
              onSubmit={(next: string) =>
                setFolders((prev) => prev.map((current, i) => (i === index ? next : current)))
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function LoaderDemo() {
  return (
    <div id="loader" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Loader</h2>
      <div className="flex flex-col gap-6">
        <Loader show center minHeight={120} />
        <Loader show centerX minHeight={80} />
        <Loader show centerY minHeight={120} />
        <Loader show minHeight={80} />
      </div>
      <h3 className="typography-header-heading-xs">PixelLoader</h3>
      <div className="flex gap-2">
        <div className="relative h-32.5 w-25 overflow-hidden rounded-md">
          <PixelLoader label="Uploading media" value={40} />
        </div>
        <div className="relative h-32.5 w-25 overflow-hidden rounded-md">
          <PixelLoader label="Your content is being processed" />
        </div>
      </div>
    </div>
  );
}

function DialogDemo() {
  const [basicOpen, setBasicOpen] = useState(false);
  const [destructiveOpen, setDestructiveOpen] = useState(false);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [upsellOpen, setUpsellOpen] = useState(false);
  const [backOpen, setBackOpen] = useState(false);
  const [graphicOpen, setGraphicOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrollOpen, setScrollOpen] = useState(false);
  const [actionsOpen, setActionsOpen] = useState(false);
  const [asideOpen, setAsideOpen] = useState(false);

  return (
    <div id="dialog" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-xs mb-4">Dialog v2</h2>

      <h3 className="typography-body-default-16px-semibold">Modal states</h3>
      <div className="flex flex-wrap gap-3">
        <Dialog open={basicOpen} onOpenChange={setBasicOpen}>
          <DialogTrigger asChild>
            <Button>Primary + secondary</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Title goes here</DialogTitle>
            </DialogHeader>
            <DialogBody>
              <DialogDescription>
                Dialog content can hold text, forms, lists, or any custom component.
              </DialogDescription>
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="secondary">CTA</Button>
              </DialogClose>
              <Button>CTA</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={actionsOpen} onOpenChange={setActionsOpen}>
          <DialogTrigger asChild>
            <Button variant="secondary">Header action</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader
              actions={
                <Button variant="secondary" size="32">
                  Action
                </Button>
              }
            >
              <DialogTitle>Title goes here</DialogTitle>
            </DialogHeader>
            <DialogBody>
              <DialogDescription>The header action sits before the close button.</DialogDescription>
            </DialogBody>
          </DialogContent>
        </Dialog>

        <Dialog open={asideOpen} onOpenChange={setAsideOpen}>
          <DialogTrigger asChild>
            <Button variant="secondary">With aside</Button>
          </DialogTrigger>
          <DialogContent
            accent="ai"
            asideLabel="Items in this flow"
            aside={
              <p className="typography-body-small-14px-regular text-content-tertiary">
                Items in this flow. The aside shows from 1360px wide.
              </p>
            }
            asideFallback={
              <button
                type="button"
                className="typography-body-small-14px-regular rounded-sm bg-surface-secondary px-4 py-3 text-left text-content-tertiary"
              >
                Below 1360px the fallback stands in for the aside.
              </button>
            }
          >
            <DialogHeader>
              <DialogTitle>Title goes here</DialogTitle>
            </DialogHeader>
            <DialogBody>
              <DialogDescription>
                The card stays centred and the aside hangs off it.
              </DialogDescription>
            </DialogBody>
            <DialogFooter>
              <Button>CTA</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={fullscreenOpen} onOpenChange={setFullscreenOpen}>
          <DialogTrigger asChild>
            <Button variant="secondary">Full screen on mobile</Button>
          </DialogTrigger>
          <DialogContent mobilePresentation="fullscreen" accent="ai">
            <DialogHeader>
              <DialogTitle>Title goes here</DialogTitle>
            </DialogHeader>
            <DialogBody>
              <DialogDescription>
                Below sm the dialog fills the screen like a page. From sm up it is the card.
              </DialogDescription>
            </DialogBody>
            <DialogFooter>
              <Button>CTA</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={destructiveOpen} onOpenChange={setDestructiveOpen}>
          <DialogTrigger asChild>
            <Button variant="secondary">Destructive</Button>
          </DialogTrigger>
          <DialogContent size="sm" mobilePresentation="card">
            <DialogHeader>
              <DialogTitle>Remove member?</DialogTitle>
            </DialogHeader>
            <DialogBody>
              <DialogDescription>
                This will remove the selected member from your team.
              </DialogDescription>
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="secondary">Cancel</Button>
              </DialogClose>
              <Button variant="destructive">Remove</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={upsellOpen} onOpenChange={setUpsellOpen}>
          <DialogTrigger asChild>
            <Button variant="secondary">Upsell</Button>
          </DialogTrigger>
          <DialogContent size="sm">
            <DialogHeader>
              <DialogTitle>Upgrade plan</DialogTitle>
            </DialogHeader>
            <DialogBody>
              <DialogDescription>
                Unlock additional team seats and advanced controls.
              </DialogDescription>
            </DialogBody>
            <DialogFooter>
              <Button variant="brand">Upgrade</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <h3 className="typography-body-default-16px-semibold mt-4">Header states</h3>
      <div className="flex flex-wrap gap-3">
        <Dialog open={backOpen} onOpenChange={setBackOpen}>
          <DialogTrigger asChild>
            <Button variant="secondary">With Back</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader onBack={() => setBackOpen(false)}>
              <DialogTitle>Step 2</DialogTitle>
            </DialogHeader>
            <DialogBody>
              <DialogDescription>This dialog has a back button in the header.</DialogDescription>
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="secondary">Cancel</Button>
              </DialogClose>
              <Button>Next</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={graphicOpen} onOpenChange={setGraphicOpen}>
          <DialogTrigger asChild>
            <Button variant="secondary">With Graphic</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader
              onBack={() => setGraphicOpen(false)}
              graphic={
                <span className="flex size-20 items-center justify-center rounded-lg bg-buttons-secondary-default">
                  <LockerIcon size={32} aria-hidden="true" />
                </span>
              }
            >
              <DialogTitle>Add a passkey</DialogTitle>
              <DialogDescription>
                Your device will ask for your face, fingerprint or screen lock.
              </DialogDescription>
            </DialogHeader>
            <DialogBody>
              <p className="typography-body-default-16px-regular text-center text-content-secondary">
                Saved to MacBook Pro · Chrome.
              </p>
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="secondary">Not now</Button>
              </DialogClose>
              <Button>Create passkey</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
          <DialogTrigger asChild>
            <Button variant="secondary">Search Header</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="sr-only">Search dialog</DialogTitle>
              <SearchField size="32" placeholder="Search..." fullWidth />
            </DialogHeader>
            <DialogBody>
              <DialogDescription>
                Search-specific headers compose the existing SearchField component.
              </DialogDescription>
            </DialogBody>
          </DialogContent>
        </Dialog>
      </div>

      <h3 className="typography-body-default-16px-semibold mt-4">Sheet and scroll</h3>
      <div className="flex flex-wrap gap-3">
        <Dialog open={scrollOpen} onOpenChange={setScrollOpen}>
          <DialogTrigger asChild>
            <Button variant="secondary">Scrollable Sheet</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Terms and Conditions</DialogTitle>
            </DialogHeader>
            <DialogBody>
              {Array.from({ length: 15 }, (_, i) => `paragraph-${i + 1}`).map((id) => (
                <p
                  key={id}
                  className="typography-body-default-16px-regular mb-4 text-content-secondary"
                >
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
                  incididunt ut labore et dolore magna aliqua.
                </p>
              ))}
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="secondary">Decline</Button>
              </DialogClose>
              <Button>Accept</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

function BottomNavigationDemo() {
  const [navValue, setNavValue] = React.useState("home");
  return (
    <div id="bottom-navigation" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Bottom Navigation</h2>
      <div className="relative h-[80px] overflow-hidden rounded-xs border border-neutral-alphas-200">
        <BottomNavigation
          value={navValue}
          onValueChange={setNavValue}
          aria-label="Demo navigation"
          className="absolute"
        >
          <BottomNavigationAction value="home" icon={<HomeIcon />} label="Home" />
          <BottomNavigationAction
            value="notifications"
            icon={<BellIcon />}
            label="Notifications"
            badge={
              <Count
                value={5}
                max={99}
                variant="default"
                size="24"
                className="ring-2 ring-background-primary"
              />
            }
          />
          <BottomNavigationAction value="create" icon={<AddIcon />} label="Create" />
          <BottomNavigationAction
            value="messages"
            icon={<MessageIcon />}
            label="Messages"
            badge={
              <Count
                value={1}
                max={99}
                variant="default"
                size="24"
                className="ring-2 ring-background-primary"
              />
            }
          />
          <BottomNavigationAction
            value="profile"
            icon={<Avatar size={32} alt="User" fallback="JD" />}
            label="Profile"
          />
        </BottomNavigation>
      </div>
    </div>
  );
}

function BreadcrumbDemo() {
  return (
    <div id="breadcrumb" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-sm mb-4">Breadcrumb</h2>
      <div className="flex flex-col gap-4">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbItem>
              <BreadcrumbPage>Current Page</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        {(["12px", "14px", "16px"] as const).map((size) => (
          <Breadcrumb key={size}>
            <BreadcrumbList size={size}>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbItem>
                <BreadcrumbLink href="/section">Section</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbItem>
                <BreadcrumbLink href="/section/subsection">Subsection</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbItem>
                <BreadcrumbPage>Current Page</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        ))}
      </div>
    </div>
  );
}

function LoadingStatusDemo() {
  const [loading, setLoading] = useState(true);
  return (
    <div id="loadingstatus" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-xs mb-4">Loading Status</h2>
      <p className="typography-body-small-14px-regular text-content-secondary">
        A visually hidden status region. Screen readers hear "Loading earnings" while the skeletons
        show, and the region stays mounted when loading ends.
      </p>
      <div className="flex w-64 flex-col gap-3">
        <LoadingStatus loading={loading} label="Loading earnings" />
        {loading ? (
          <div aria-hidden="true">
            <Skeleton variant="text" width="60%" />
            <Skeleton variant="text" width="40%" />
          </div>
        ) : (
          <p className="typography-body-default-16px-regular text-content-primary">$1,234.56</p>
        )}
        <Button variant="secondary" size="32" onClick={() => setLoading((value) => !value)}>
          {loading ? "Finish loading" : "Load again"}
        </Button>
      </div>
    </div>
  );
}

function SkeletonDemo() {
  return (
    <div id="skeleton" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-xs mb-4">Skeleton</h2>

      {/* Variants */}
      <h3 className="typography-body-default-16px-semibold">Variants</h3>
      <div className="flex flex-col gap-4">
        <div>
          <p className="typography-description-12px-regular mb-1 text-content-tertiary">text</p>
          <Skeleton variant="text" width={240} />
          <Skeleton variant="text" width="80%" />
          <Skeleton variant="text" width="60%" />
        </div>
        <div>
          <p className="typography-description-12px-regular mb-1 text-content-tertiary">circular</p>
          <div className="flex gap-3">
            <Skeleton variant="circular" width={24} height={24} />
            <Skeleton variant="circular" width={40} height={40} />
            <Skeleton variant="circular" width={64} height={64} />
          </div>
        </div>
        <div>
          <p className="typography-description-12px-regular mb-1 text-content-tertiary">
            rectangular
          </p>
          <Skeleton variant="rectangular" width="100%" height={120} />
        </div>
        <div>
          <p className="typography-description-12px-regular mb-1 text-content-tertiary">rounded</p>
          <Skeleton variant="rounded" width="100%" height={120} />
        </div>
      </div>

      <h3 className="typography-body-default-16px-semibold mt-4">Radius</h3>
      <div className="grid grid-cols-3 gap-4">
        {(["sm", "md", "lg"] as const).map((radius) => (
          <div key={radius}>
            <p className="typography-description-12px-regular mb-1 text-content-tertiary">
              radius={radius}
            </p>
            <Skeleton variant="rectangular" radius={radius} width="100%" height={80} />
          </div>
        ))}
      </div>

      {/* Animations */}
      <h3 className="typography-body-default-16px-semibold mt-4">Animations</h3>
      <div className="flex flex-col gap-4">
        <div>
          <p className="typography-description-12px-regular mb-1 text-content-tertiary">
            pulse (default)
          </p>
          <Skeleton variant="rectangular" width="100%" height={60} animation="pulse" />
        </div>
        <div>
          <p className="typography-description-12px-regular mb-1 text-content-tertiary">wave</p>
          <Skeleton variant="rectangular" width="100%" height={60} animation="wave" />
        </div>
        <div>
          <p className="typography-description-12px-regular mb-1 text-content-tertiary">disabled</p>
          <Skeleton variant="rectangular" width="100%" height={60} animation={false} />
        </div>
      </div>

      {/* Wrapping children */}
      <h3 className="typography-body-default-16px-semibold mt-4">Wrapping children</h3>
      <Skeleton variant="rounded">
        <div className="h-24 w-64">Content shape preserved</div>
      </Skeleton>

      {/* Composition: Avatar + Text */}
      <h3 className="typography-body-default-16px-semibold mt-4">Composition patterns</h3>
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <Skeleton variant="circular" width={48} height={48} />
          <div className="flex-1 space-y-1">
            <Skeleton variant="text" width="60%" />
            <Skeleton variant="text" width="40%" />
          </div>
        </div>

        {/* Composition: Card */}
        <div className="w-72 space-y-3 rounded-xs border border-neutral-alphas-200 p-0 pb-3">
          <Skeleton variant="rectangular" width="100%" height={160} />
          <div className="flex items-center gap-3 px-3">
            <Skeleton variant="circular" width={40} height={40} />
            <div className="flex-1 space-y-1">
              <Skeleton variant="text" width="70%" />
              <Skeleton variant="text" width="50%" />
            </div>
          </div>
        </div>

        {/* Composition: Card with wave */}
        <div className="w-72 space-y-3 rounded-xs border border-neutral-alphas-200 p-0 pb-3">
          <Skeleton variant="rectangular" width="100%" height={160} animation="wave" />
          <div className="flex items-center gap-3 px-3">
            <Skeleton variant="circular" width={40} height={40} animation="wave" />
            <div className="flex-1 space-y-1">
              <Skeleton variant="text" width="70%" animation="wave" />
              <Skeleton variant="text" width="50%" animation="wave" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CardDemo() {
  return (
    <div id="card" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-xs mb-4">Card</h2>

      <h3 className="typography-body-default-16px-semibold">Hierarchy × Type</h3>
      <div className="flex flex-wrap items-start gap-6">
        {(["primary", "secondary", "panel"] as const).map((hierarchy) =>
          (["default", "header-only", "container"] as const).map((type) => (
            <Card key={`${hierarchy}-${type}`} hierarchy={hierarchy} type={type} className="w-64">
              {type !== "container" && (
                <CardHeader>
                  <CardTitle>Title goes here</CardTitle>
                </CardHeader>
              )}
              <CardContent>
                <p className="typography-body-small-14px-regular text-content-tertiary">
                  {hierarchy} / {type}
                </p>
              </CardContent>
              {type === "default" && (
                <CardFooter>
                  <Button variant="secondary" size="32" fullWidth>
                    CTA
                  </Button>
                  <Button variant="primary" size="32" fullWidth>
                    CTA
                  </Button>
                </CardFooter>
              )}
            </Card>
          )),
        )}
      </div>

      <h3 className="typography-body-default-16px-semibold mt-4">Interactive</h3>
      <Card hierarchy="primary" type="header-only" interactive className="max-w-sm">
        <CardHeader>
          <CardTitle>Title goes here</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="typography-body-small-14px-regular text-content-tertiary">
            Hover to see the interactive treatment
          </p>
        </CardContent>
      </Card>

      <h3 className="typography-body-default-16px-semibold mt-4">Legacy variants (deprecated)</h3>
      <div className="flex flex-wrap items-start gap-6">
        {(["outlined", "elevated", "filled", "ghost"] as const).map((variant) => (
          <Card key={variant} variant={variant} className="w-64">
            <CardHeader>
              <CardTitle>Card title</CardTitle>
              <CardDescription>Card description text</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="typography-body-small-14px-regular text-content-tertiary">
                Content goes here
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <h3 className="typography-body-default-16px-semibold mt-4">No padding</h3>
      <Card className="max-w-sm" noPadding>
        <div className="h-40 w-full rounded-t-md bg-neutral-alphas-200" />
        <div className="p-4">
          <CardHeader>
            <CardTitle>Media Card</CardTitle>
            <CardDescription>Card with an image banner</CardDescription>
          </CardHeader>
        </div>
      </Card>
    </div>
  );
}

function CreatorCardDemo() {
  const background = (
    <img
      src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=320&h=352&fit=crop"
      alt=""
      loading="lazy"
    />
  );
  const avatar = {
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=128&h=128&fit=crop",
    fallback: "JD",
  };
  const shared = {
    background,
    avatar,
    pill: { variant: "contrast" as const, children: "Popular this week" },
    name: "Jane Doe",
    verified: true,
    tagline: "412 posts",
    content: <span className="block truncate">$9.99 / month</span>,
  };

  return (
    <div id="creator-card" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-xs mb-4">Creator Card</h2>
      <h3 className="typography-body-default-16px-semibold">States</h3>
      <div className="flex flex-wrap items-start gap-6">
        <CreatorCard
          {...shared}
          className="w-40 rounded-md"
          action={
            <Button variant="primary" size="32" fullWidth>
              Subscribe
            </Button>
          }
        />
        <CreatorCard
          {...shared}
          className="w-40 rounded-md"
          action={
            <Button variant="secondary" size="32" fullWidth>
              Subscribed
            </Button>
          }
        />
      </div>
      <h3 className="typography-body-default-16px-semibold">Width and optional slots</h3>
      <div className="flex flex-wrap items-start gap-6">
        <CreatorCard
          {...shared}
          className="w-64 rounded-md"
          pill={{ variant: "brand", children: "New creator" }}
          action={
            <Button variant="brand" size="32" fullWidth>
              Subscribe
            </Button>
          }
        />
        <CreatorCard {...shared} className="w-40 rounded-md" pill={undefined} />
        <CreatorCard {...shared} className="w-40 rounded-md" avatar={undefined} />
      </div>
    </div>
  );
}

function ChatEmbedDemo() {
  const cover = "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&h=320&fit=crop";
  const stream =
    "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800&h=480&fit=crop";
  const game = "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=480&fit=crop";
  const avatar =
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=128&h=128&fit=crop";
  const watchers = [
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&fit=crop",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop",
  ].map((src) => ({ src, alt: "" }));
  const creatorAvatar = { src: avatar, alt: "Jane Doe", fallback: "JD" };

  return (
    <div id="chat-embed" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-xs mb-4">Chat Embed</h2>

      <h3 className="typography-body-default-16px-semibold">Live status</h3>
      <div className="flex gap-2">
        <LiveStatus variant="live" />
        <LiveStatus variant="ended" />
      </div>

      <h3 className="typography-body-default-16px-semibold mt-4">Creator</h3>
      <ChatEmbed
        href="https://www.fanvue.com"
        media={<img src={cover} alt="" loading="lazy" />}
        avatar={creatorAvatar}
        title="Jane Doe"
        subtitle="@jane_doe"
        verified
        aiDisclosure
        action={
          <Button variant="white" size="32">
            View Profile
          </Button>
        }
      />

      <h3 className="typography-body-default-16px-semibold mt-4">Experiences</h3>
      <div className="flex flex-col gap-2">
        <ChatEmbed
          variant="experience"
          href="https://www.fanvue.com"
          media={<img src={cover} alt="" loading="lazy" />}
          avatar={creatorAvatar}
          title="Launch your page"
          subtitle="Made by @jane_doe"
          verified
          action={
            <Button variant="white" size="32">
              Open
            </Button>
          }
        />
        <ChatEmbed
          variant="experience"
          href="https://www.fanvue.com"
          badge={<LiveStatus variant="live" />}
          category="Audio"
          media={<img src={stream} alt="" loading="lazy" />}
          avatar={creatorAvatar}
          title="Friday night Q&A"
          subtitle="Made by @jane_doe"
          verified
          socialProof={{ avatars: watchers, label: "+3 watching" }}
          action={
            <Button variant="white" size="32">
              Join
            </Button>
          }
        />
        <ChatEmbed
          variant="experience"
          href="https://www.fanvue.com"
          badge={<LiveStatus variant="ended" />}
          meta="2 hours ago"
          inactive
          media={<img src={stream} alt="" loading="lazy" />}
          avatar={creatorAvatar}
          title="Friday night Q&A"
          subtitle="Made by @jane_doe"
          action={
            <Button variant="white" size="32">
              Follow
            </Button>
          }
        />
        <ChatEmbed
          variant="experience"
          href="https://www.fanvue.com"
          category="Game"
          media={<img src={game} alt="" loading="lazy" />}
          avatar={creatorAvatar}
          title="Neon Run"
          subtitle="Made by @jane_doe"
          action={
            <Button variant="white" size="32">
              Play Now
            </Button>
          }
        />
        <ChatEmbedSkeleton variant="experience" />
        <ChatEmbedUnavailable variant="experience" icon={<InfoCircleIcon className="size-6" />} />
      </div>
    </div>
  );
}

function CreatorTileDemo() {
  const sampleImage =
    "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=720&h=400&fit=crop";
  const sampleAvatar =
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=128&h=128&fit=crop";

  return (
    <div id="creator-tile" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-xs mb-4">Creator Tile</h2>

      <h3 className="typography-body-default-16px-semibold">Default</h3>
      <div className="w-[361px]">
        <CreatorTile
          background={<img src={sampleImage} alt="" loading="lazy" />}
          avatar={{ src: sampleAvatar, alt: "Aitana Lopez", fallback: "AL" }}
          name="Aitana Lopez"
          tagline="@fit_aitana"
          action={
            <Button variant="primary" size="32">
              Follow
            </Button>
          }
          className="rounded-lg"
        />
      </div>

      <h3 className="typography-body-default-16px-semibold mt-4">Without action</h3>
      <div className="w-[361px]">
        <CreatorTile
          background={<img src={sampleImage} alt="" loading="lazy" />}
          avatar={{ src: sampleAvatar, alt: "Aitana Lopez", fallback: "AL" }}
          name="Aitana Lopez"
          tagline="@fit_aitana"
          className="rounded-lg"
        />
      </div>

      <h3 className="typography-body-default-16px-semibold mt-4">Aspect ratio</h3>
      <div className="flex flex-wrap items-start gap-4">
        {(["tall", "medium", "short", "banner"] as const).map((aspectRatio) => (
          <div key={aspectRatio} className="flex w-[280px] flex-col gap-2">
            <CreatorTile
              background={<img src={sampleImage} alt="" loading="lazy" />}
              avatar={{
                src: sampleAvatar,
                alt: "Aitana Lopez",
                fallback: "AL",
              }}
              name="Aitana Lopez"
              tagline="@fit_aitana"
              action={
                <Button variant="primary" size="32">
                  Follow
                </Button>
              }
              aspectRatio={aspectRatio}
              className="rounded-lg"
            />
            <p className="typography-description-12px-regular text-content-secondary">
              aspectRatio=&quot;{aspectRatio}&quot;
            </p>
          </div>
        ))}
      </div>

      <h3 className="typography-body-default-16px-semibold mt-4">Banner ratio with badges</h3>
      <div className="w-[400px]">
        <CreatorTile
          background={<img src={sampleImage} alt="" loading="lazy" />}
          avatar={{ src: sampleAvatar, alt: "Jane Doe", fallback: "JD" }}
          name={
            <UserDisplayName verified aiDisclosure className="text-white">
              Jane Doe
            </UserDisplayName>
          }
          tagline="@jane_doe"
          action={
            <Button variant="white" size="32" className="rounded-full">
              View Profile
            </Button>
          }
          aspectRatio="banner"
          className="rounded-lg"
        />
      </div>
    </div>
  );
}

function App() {
  const [dark, setDark] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);
  const [tocFilter, setTocFilter] = useState("");

  React.useEffect(() => {
    document.body.classList.toggle("dark", dark);
  }, [dark]);

  const sections = [
    { id: "accordion", label: "Accordion" },
    { id: "alert", label: "Alert" },
    { id: "banner", label: "Banner" },
    { id: "critical-banner", label: "Critical Banner" },
    { id: "autocomplete", label: "Autocomplete" },
    { id: "audioupload", label: "Audio Upload" },
    { id: "voicenote", label: "Voice Note" },
    { id: "avatar", label: "Avatar" },
    { id: "badge", label: "Badge" },
    { id: "bottom-navigation", label: "Bottom Navigation" },
    { id: "button", label: "Button" },
    { id: "buttonstack", label: "Button Stack" },
    { id: "subscribebutton", label: "Subscribe Button" },
    { id: "card", label: "Card" },
    { id: "charts", label: "Charts" },
    { id: "checkbox", label: "Checkbox" },
    { id: "chip", label: "Chip" },
    { id: "count", label: "Count" },
    { id: "fan-follower-count", label: "Fan & Follower Count" },
    { id: "creator-card", label: "Creator Card" },
    { id: "creator-cover", label: "Creator Cover" },
    { id: "profile-header", label: "Profile Header" },
    { id: "creator-tile", label: "Creator Tile" },
    { id: "chat-embed", label: "Chat Embed" },
    { id: "cycling-text", label: "Cycling Text" },
    { id: "datepicker", label: "Date Picker" },
    { id: "dialog", label: "Dialog" },
    { id: "divider", label: "Divider" },
    { id: "empty-state", label: "Empty State" },
    { id: "dropdownmenu", label: "Dropdown menu" },
    { id: "filtermenu", label: "Filter menu" },
    { id: "filtersheet", label: "Filter sheet" },
    { id: "drawer", label: "Drawer" },
    { id: "iconbutton", label: "Icon Button" },
    { id: "favouritebutton", label: "Favourite Button" },
    { id: "audiorecordbutton", label: "Audio Record Button" },
    { id: "icons", label: "Icons" },
    { id: "image-choice-tile", label: "Image Choice Tile" },
    { id: "infobox", label: "InfoBox" },
    { id: "inlineedit", label: "Inline Edit" },
    { id: "link", label: "Link" },
    { id: "loader", label: "Loader" },
    { id: "loadingstatus", label: "Loading Status" },
    { id: "logo", label: "Logo" },
    { id: "mediaplaychip", label: "Media Play Chip" },
    { id: "segmentedcontrol", label: "Segmented Control" },
    { id: "mediastatusindicator", label: "Media Status Indicator" },
    { id: "stepper", label: "Stepper" },
    { id: "mobilestepper", label: "Mobile Stepper" },
    { id: "optioncarousel", label: "Option Carousel" },
    { id: "pagination", label: "Pagination" },
    { id: "passwordfield", label: "Password Field" },
    { id: "pill", label: "Pill" },
    { id: "popover", label: "Popover" },
    { id: "profile-status", label: "Profile Status" },
    { id: "progressbar", label: "Progress Bar" },
    { id: "radio", label: "Radio" },
    { id: "searchfield", label: "Search Field" },
    { id: "select", label: "Select" },
    { id: "skeleton", label: "Skeleton" },
    { id: "slider", label: "Slider" },
    { id: "snackbar", label: "Snackbar" },
    { id: "switch", label: "Switch" },
    { id: "switchfield", label: "Switch Field" },
    { id: "switchbutton", label: "Switch Button" },
    { id: "switchtoggle", label: "Switch Toggle" },
    { id: "tabs", label: "Tabs" },
    { id: "table", label: "Table" },
    { id: "tag", label: "Tag" },
    { id: "tag-picker", label: "TagPicker" },
    { id: "textarea", label: "Text Area" },
    { id: "textfield", label: "Text Field" },
    { id: "toast", label: "Toast" },
    { id: "undoalertprompt", label: "Undo Alert Prompt" },
    { id: "loader", label: "Loader" },
    { id: "breadcrumb", label: "Breadcrumb" },
    { id: "skeleton", label: "Skeleton" },
    { id: "tooltip", label: "Tooltip" },
    { id: "typography", label: "Typography" },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setTocOpen(false);
      setTocFilter("");
    }
  };

  return (
    <div className="min-h-screen bg-background-primary text-content-primary">
      <ToastProvider>
        {/* Dark / Light toggle and TOC */}
        <div className="sticky top-0 z-50 flex items-center justify-between gap-3 border-neutral-alphas-200 border-b bg-inherit px-4 py-3">
          <div className="relative">
            <Button
              variant="secondary"
              size="40"
              onClick={() => {
                setTocOpen((prev) => !prev);
                setTocFilter("");
              }}
              aria-label="Toggle table of contents"
              leftIcon={<HomeIcon />}
              rightIcon={
                <ChevronRightIcon
                  className={`transition-transform ${tocOpen ? "rotate-90" : ""}`}
                />
              }
            >
              Components
            </Button>
            {tocOpen && (
              <>
                <div
                  className="fixed inset-0 z-60"
                  onClick={() => {
                    setTocOpen(false);
                    setTocFilter("");
                  }}
                  aria-hidden="true"
                />
                <div className="absolute top-full left-0 z-70 mt-2 max-h-[calc(100vh-100px)] w-64 overflow-y-auto rounded-xs border border-neutral-alphas-200 bg-surface-primary shadow-lg">
                  <div className="p-2">
                    <input
                      ref={(el) => el?.focus()}
                      type="text"
                      value={tocFilter}
                      onChange={(e) => setTocFilter(e.target.value)}
                      placeholder="Filter components..."
                      className="typography-body-small-14px-regular mb-2 w-full rounded-sm border border-neutral-alphas-200 bg-transparent px-3 py-2 text-content-primary placeholder:text-content-secondary focus:outline-none"
                    />
                    {sections
                      .filter((s) => s.label.toLowerCase().includes(tocFilter.toLowerCase()))
                      .map((section) => (
                        <button
                          key={section.id}
                          type="button"
                          onClick={() => scrollToSection(section.id)}
                          className="typography-body-small-14px-semibold w-full rounded px-3 py-2 text-left text-content-primary hover:bg-neutral-alphas-100"
                        >
                          {section.label}
                        </button>
                      ))}
                  </div>
                </div>
              </>
            )}
          </div>
          <div className="flex items-center gap-3">
            <span className="typography-body-small-14px-semibold">{dark ? "Dark" : "Light"}</span>
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${dark ? "bg-brand-primary-default" : "bg-neutral-alphas-200"}`}
              aria-label="Toggle dark mode"
            >
              <span
                className={`pointer-events-none inline-block size-5 rounded-full bg-white shadow-sm ring-0 transition-transform ${dark ? "translate-x-5" : "translate-x-0"}`}
              />
            </button>
          </div>
        </div>

        <main className="container mx-auto px-4 py-12">
          <section className="space-y-8">
            {/* Logo */}
            <LogoDemo />

            {/* Media Play Chip */}
            <MediaPlayChipDemo />

            <SegmentedControlDemo />

            {/* Media Status Indicator */}
            <MediaStatusIndicatorDemo />

            {/* Icons */}
            <IconsDemo />

            {/* Typography */}
            <TypographyDemo />

            {/* Avatar */}
            <AvatarDemo />

            {/* Accordion */}
            <AccordionDemo />

            {/* Alert */}
            <AlertDemo />

            {/* Banner */}
            <BannerDemo />

            {/* Critical Banner */}
            <CriticalBannerDemo />

            {/* Empty State */}
            <EmptyStateDemo />

            {/* Creator Cover */}
            <CreatorCoverDemo />

            {/* Profile Header */}
            <ProfileHeaderDemo />

            {/* Creator Card */}
            <CreatorCardDemo />

            {/* Creator Tile */}
            <CreatorTileDemo />

            {/* Chat Embed */}
            <ChatEmbedDemo />

            {/* Button */}
            <ButtonDemo />

            {/* Button Stack */}
            <ButtonStackDemo />

            {/* Subscribe Button */}
            <SubscribeButtonDemo />

            {/* Badge */}
            <BadgeDemo />

            {/* Link */}
            <LinkDemo />

            {/* Icon Button */}
            <IconButtonDemo />

            <FavouriteButtonDemo />

            {/* Button Icon Group */}
            <ButtonIconGroupDemo />

            {/* Audio Record Button */}
            <AudioRecordButtonDemo />

            {/* Pill */}
            <PillDemo />
            <TagDemo />
            <TagPickerDemo />
            <UserItemTrailingDemo />
            <TrendPillDemo />
            <AnimatedNumberDemo />
            <AiButtonDemo />
            <DemographicsDemo />

            {/* Checkbox */}
            <CheckboxDemo />

            {/* Radio */}
            <RadioDemo />

            {/* TextField */}
            <TextFieldShowcase />

            {/* PasswordField */}
            <PasswordFieldShowcase />

            {/* TextArea */}
            <TextAreaShowcase />

            {/* ChatInput */}
            <ChatInputShowcase />

            {/* SearchField */}
            <SearchFieldShowcase />

            {/* Autocomplete */}
            <AutocompleteDemo />

            {/* Select */}
            <SelectDemo />

            {/* Count */}
            <CountDemo />

            {/* Fan & Follower Count */}
            <FanFollowerCountDemo />

            {/* Cycling Text */}
            <CyclingTextDemo />

            {/* Chip */}
            <ChipDemo />

            {/* Snackbar */}
            <SnackbarDemo />

            {/* Switch */}
            <SwitchDemo />

            {/* SwitchField */}
            <SwitchFieldDemo />

            {/* SwitchToggle */}
            <SwitchButtonDemo />
            <SwitchToggleDemo />

            {/* DatePicker */}
            <DatePickerDemo />

            {/* Divider */}
            <DividerDemo />

            {/* Dropdown menu */}
            <DropdownMenuDemo />

            <FilterMenuDemo />

            <FilterSheetDemo />

            {/* Drawer */}
            <DrawerDemo />

            {/* Tabs */}
            <TabsDemo />

            {/* Table */}
            <TableDemo />

            {/* Slider */}
            <SliderDemo />

            {/* Pagination */}
            <PaginationDemo />
            <PageSelectorDemo />

            {/* Popover */}
            <PopoverDemo />

            {/* Profile Status */}
            <ProfileStatusDemo />

            {/* ProgressBar */}
            <ProgressBarDemo />

            {/* Rating Summary */}
            <RatingSummaryDemo />

            {/* Review Card */}
            <ReviewCardDemo />

            {/* Stepper */}
            <StepperDemo />

            {/* MobileStepper */}
            <MobileStepperDemo />

            <OptionCarouselDemo />

            {/* Tooltip */}
            <TooltipDemo />

            {/* Image Choice Tile */}
            <ImageChoiceTileDemo />

            <InfoBoxDemo />

            {/* Inline Edit */}
            <InlineEditDemo />

            {/* Audio Upload */}
            <AudioUploadDemo />

            {/* Voice Note */}
            <VoiceNoteDemo />

            {/* Loader */}
            <LoaderDemo />

            {/* Skeleton */}
            <SkeletonDemo />

            <LoadingStatusDemo />

            {/* Card */}
            <CardDemo />

            {/* Toast */}
            <ToastDemo />

            {/* Undo Alert Prompt */}
            <UndoAlertPromptDemo />

            {/* Dialog */}
            <DialogDemo />

            {/* Bottom Navigation */}
            <BottomNavigationDemo />

            {/* Breadcrumb */}
            <BreadcrumbDemo />

            {/* Charts */}
            <ChartsDemo />
          </section>
        </main>
      </ToastProvider>
    </div>
  );
}

const chartMultiConfig = {
  subscription: {
    label: "Subscription",
    color: "var(--color-special-chart-teal)",
  },
  message: { label: "Message", color: "var(--color-special-chart-sky)" },
  tip: { label: "Tip", color: "var(--color-special-chart-orange)" },
};
const chartMultiData = [
  { day: "Mon", subscription: 85, message: 23, tip: 8 },
  { day: "Tue", subscription: 92, message: 34, tip: 15 },
  { day: "Wed", subscription: 108, message: 41, tip: 22 },
  { day: "Thu", subscription: 89, message: 28, tip: 18 },
  { day: "Fri", subscription: 134, message: 52, tip: 28 },
];

const chartBarConfig = {
  revenue: { label: "Revenue", color: "var(--color-special-chart-teal)" },
};
const chartBarData = [
  { type: "Photos", revenue: 4200 },
  { type: "Videos", revenue: 7800 },
  { type: "Messages", revenue: 3100 },
  { type: "Tips", revenue: 5400 },
];

function ChartsDemo() {
  const [visible, setVisible] = React.useState(new Set(["subscription", "message", "tip"]));

  return (
    <div id="charts" className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="typography-header-heading-xs mb-4">Charts</h2>

      <h3 className="typography-body-default-16px-semibold">ChartCard + Line</h3>
      <ChartCard
        title="Total Earnings"
        subtitle="$4,523"
        trendChip={{ label: "12.5% vs prev", trend: "positive" }}
        dateInfo="Mar 1 – Mar 14"
      >
        <ChartContainer config={simpleLineConfig} className="h-48 w-full">
          <LineChart accessibilityLayer data={simpleLineData}>
            <ChartGrid />
            <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line
              type="monotone"
              dataKey="earnings"
              stroke="var(--color-earnings)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </ChartCard>

      <h3 className="typography-body-default-16px-semibold">ChartCard Loading</h3>
      <ChartCard title="Revenue" loading>
        <ChartLoadingOverlay loading>
          <div className="h-48 w-full" />
        </ChartLoadingOverlay>
      </ChartCard>

      <h3 className="typography-body-default-16px-semibold">
        ChartCard Metric Tiles (no children)
      </h3>
      <div className="grid gap-4 sm:grid-cols-3">
        <ChartCard
          title="Total Earnings"
          subtitle="$4,523"
          tooltip="Total earnings for the selected period."
          trendChip={{ label: "12.5% vs prev", trend: "positive" }}
          dateInfo="Mar 1 – Mar 14"
        />
        <ChartCard
          title="Subscribers"
          subtitle="1,284"
          trendChip={{ label: "3.1% vs prev", trend: "negative" }}
          dateInfo="Mar 1 – Mar 14"
        />
        <ChartCard
          hierarchy="secondary"
          title="Avg. Spend"
          subtitle="$18.40"
          dateInfo="Mar 1 – Mar 14"
        />
      </div>

      <h3 className="typography-body-default-16px-semibold">Toggleable Multi-Series</h3>
      <ChartSeriesToggle
        items={[
          {
            key: "subscription",
            label: "Subscription",
            color: "var(--color-special-chart-teal)",
          },
          {
            key: "message",
            label: "Message",
            color: "var(--color-special-chart-sky)",
          },
          {
            key: "tip",
            label: "Tip",
            color: "var(--color-special-chart-orange)",
          },
        ]}
        value={visible}
        onValueChange={setVisible}
      />
      <ChartContainer config={chartMultiConfig} className="h-48 w-full">
        <LineChart accessibilityLayer data={chartMultiData}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
          <ChartTooltip content={<ChartTooltipContent />} />
          {[...visible].map((key) => (
            <Line
              key={key}
              type="monotone"
              dataKey={key}
              stroke={`var(--color-${key})`}
              strokeWidth={2}
              dot={false}
            />
          ))}
        </LineChart>
      </ChartContainer>

      <h3 className="typography-body-default-16px-semibold">Bar Chart</h3>
      <ChartContainer config={chartBarConfig} className="h-48 w-full">
        <BarChart accessibilityLayer data={chartBarData}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="type" tickLine={false} axisLine={false} tickMargin={8} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey="revenue" fill="var(--color-revenue)" radius={[999, 999, 0, 0]} />
        </BarChart>
      </ChartContainer>
    </div>
  );
}

export default App;
