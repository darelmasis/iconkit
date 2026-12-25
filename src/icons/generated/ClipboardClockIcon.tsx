import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClipboardClockIconLight as ClipboardClockIconLightClassic, ClipboardClockIconRegular as ClipboardClockIconRegularClassic, ClipboardClockIconSolid as ClipboardClockIconSolidClassic, ClipboardClockIconThin as ClipboardClockIconThinClassic } from "../static/classic/c.js";
import { ClipboardClockIconDefault as ClipboardClockIconDefaultDuotone, ClipboardClockIconLight as ClipboardClockIconLightDuotone, ClipboardClockIconRegular as ClipboardClockIconRegularDuotone, ClipboardClockIconThin as ClipboardClockIconThinDuotone } from "../static/duotone/c.js";
import { ClipboardClockIconLight as ClipboardClockIconLightSharp, ClipboardClockIconRegular as ClipboardClockIconRegularSharp, ClipboardClockIconSolid as ClipboardClockIconSolidSharp, ClipboardClockIconThin as ClipboardClockIconThinSharp } from "../static/sharp/c.js";
import { ClipboardClockIconLight as ClipboardClockIconLightSharpDuotone, ClipboardClockIconRegular as ClipboardClockIconRegularSharpDuotone, ClipboardClockIconSolid as ClipboardClockIconSolidSharpDuotone, ClipboardClockIconThin as ClipboardClockIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClipboardClockIconLightClassic,
    "regular": ClipboardClockIconRegularClassic,
    "solid": ClipboardClockIconSolidClassic,
    "thin": ClipboardClockIconThinClassic,
  },
  "duotone": {
    "default": ClipboardClockIconDefaultDuotone,
    "light": ClipboardClockIconLightDuotone,
    "regular": ClipboardClockIconRegularDuotone,
    "thin": ClipboardClockIconThinDuotone,
  },
  "sharp": {
    "light": ClipboardClockIconLightSharp,
    "regular": ClipboardClockIconRegularSharp,
    "solid": ClipboardClockIconSolidSharp,
    "thin": ClipboardClockIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClipboardClockIconLightSharpDuotone,
    "regular": ClipboardClockIconRegularSharpDuotone,
    "solid": ClipboardClockIconSolidSharpDuotone,
    "thin": ClipboardClockIconThinSharpDuotone,
  },
};

export const ClipboardClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
