import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  IdealIconDefault,
  ImdbIconDefault,
  InstagramIconDefault,
  InstagramSquareIconDefault,
  InstalodIconDefault,
  IntercomIconDefault,
  InternetArchiveIconDefault,
  InternetExplorerIconDefault,
  InvisionIconDefault,
  IoxhostIconDefault,
  ItchIoIconDefault,
  ItunesIconDefault,
  ItunesNoteIconDefault,
} from "../../../icons/static/brands/i.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const IdealVariants = {
  "default": IdealIconDefault,
};

export const IdealIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = IdealVariants[variant as keyof typeof IdealVariants]
      ?? IdealVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use IdealIcon instead. */
export { IdealIcon as Ideal };

const ImdbVariants = {
  "default": ImdbIconDefault,
};

export const ImdbIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ImdbVariants[variant as keyof typeof ImdbVariants]
      ?? ImdbVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ImdbIcon instead. */
export { ImdbIcon as Imdb };

const InstagramVariants = {
  "default": InstagramIconDefault,
};

export const InstagramIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = InstagramVariants[variant as keyof typeof InstagramVariants]
      ?? InstagramVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use InstagramIcon instead. */
export { InstagramIcon as Instagram };

const InstagramSquareVariants = {
  "default": InstagramSquareIconDefault,
};

export const InstagramSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = InstagramSquareVariants[variant as keyof typeof InstagramSquareVariants]
      ?? InstagramSquareVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use InstagramSquareIcon instead. */
export { InstagramSquareIcon as InstagramSquare };

const InstalodVariants = {
  "default": InstalodIconDefault,
};

export const InstalodIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = InstalodVariants[variant as keyof typeof InstalodVariants]
      ?? InstalodVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use InstalodIcon instead. */
export { InstalodIcon as Instalod };

const IntercomVariants = {
  "default": IntercomIconDefault,
};

export const IntercomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = IntercomVariants[variant as keyof typeof IntercomVariants]
      ?? IntercomVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use IntercomIcon instead. */
export { IntercomIcon as Intercom };

const InternetArchiveVariants = {
  "default": InternetArchiveIconDefault,
};

export const InternetArchiveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = InternetArchiveVariants[variant as keyof typeof InternetArchiveVariants]
      ?? InternetArchiveVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use InternetArchiveIcon instead. */
export { InternetArchiveIcon as InternetArchive };

const InternetExplorerVariants = {
  "default": InternetExplorerIconDefault,
};

export const InternetExplorerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = InternetExplorerVariants[variant as keyof typeof InternetExplorerVariants]
      ?? InternetExplorerVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use InternetExplorerIcon instead. */
export { InternetExplorerIcon as InternetExplorer };

const InvisionVariants = {
  "default": InvisionIconDefault,
};

export const InvisionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = InvisionVariants[variant as keyof typeof InvisionVariants]
      ?? InvisionVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use InvisionIcon instead. */
export { InvisionIcon as Invision };

const IoxhostVariants = {
  "default": IoxhostIconDefault,
};

export const IoxhostIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = IoxhostVariants[variant as keyof typeof IoxhostVariants]
      ?? IoxhostVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use IoxhostIcon instead. */
export { IoxhostIcon as Ioxhost };

const ItchIoVariants = {
  "default": ItchIoIconDefault,
};

export const ItchIoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ItchIoVariants[variant as keyof typeof ItchIoVariants]
      ?? ItchIoVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ItchIoIcon instead. */
export { ItchIoIcon as ItchIo };

const ItunesVariants = {
  "default": ItunesIconDefault,
};

export const ItunesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ItunesVariants[variant as keyof typeof ItunesVariants]
      ?? ItunesVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ItunesIcon instead. */
export { ItunesIcon as Itunes };

const ItunesNoteVariants = {
  "default": ItunesNoteIconDefault,
};

export const ItunesNoteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ItunesNoteVariants[variant as keyof typeof ItunesNoteVariants]
      ?? ItunesNoteVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ItunesNoteIcon instead. */
export { ItunesNoteIcon as ItunesNote };
