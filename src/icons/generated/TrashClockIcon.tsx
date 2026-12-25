import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrashClockIconLight as TrashClockIconLightClassic, TrashClockIconRegular as TrashClockIconRegularClassic, TrashClockIconSolid as TrashClockIconSolidClassic, TrashClockIconThin as TrashClockIconThinClassic } from "../static/classic/t.js";
import { TrashClockIconDefault as TrashClockIconDefaultDuotone, TrashClockIconLight as TrashClockIconLightDuotone, TrashClockIconRegular as TrashClockIconRegularDuotone, TrashClockIconThin as TrashClockIconThinDuotone } from "../static/duotone/t.js";
import { TrashClockIconLight as TrashClockIconLightSharp, TrashClockIconRegular as TrashClockIconRegularSharp, TrashClockIconSolid as TrashClockIconSolidSharp, TrashClockIconThin as TrashClockIconThinSharp } from "../static/sharp/t.js";
import { TrashClockIconLight as TrashClockIconLightSharpDuotone, TrashClockIconRegular as TrashClockIconRegularSharpDuotone, TrashClockIconSolid as TrashClockIconSolidSharpDuotone, TrashClockIconThin as TrashClockIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrashClockIconLightClassic,
    "regular": TrashClockIconRegularClassic,
    "solid": TrashClockIconSolidClassic,
    "thin": TrashClockIconThinClassic,
  },
  "duotone": {
    "default": TrashClockIconDefaultDuotone,
    "light": TrashClockIconLightDuotone,
    "regular": TrashClockIconRegularDuotone,
    "thin": TrashClockIconThinDuotone,
  },
  "sharp": {
    "light": TrashClockIconLightSharp,
    "regular": TrashClockIconRegularSharp,
    "solid": TrashClockIconSolidSharp,
    "thin": TrashClockIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrashClockIconLightSharpDuotone,
    "regular": TrashClockIconRegularSharpDuotone,
    "solid": TrashClockIconSolidSharpDuotone,
    "thin": TrashClockIconThinSharpDuotone,
  },
};

export const TrashClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
