import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClipboardListIconLight as ClipboardListIconLightClassic, ClipboardListIconRegular as ClipboardListIconRegularClassic, ClipboardListIconSolid as ClipboardListIconSolidClassic, ClipboardListIconThin as ClipboardListIconThinClassic } from "../static/classic/c.js";
import { ClipboardListIconDefault as ClipboardListIconDefaultDuotone, ClipboardListIconLight as ClipboardListIconLightDuotone, ClipboardListIconRegular as ClipboardListIconRegularDuotone, ClipboardListIconThin as ClipboardListIconThinDuotone } from "../static/duotone/c.js";
import { ClipboardListIconLight as ClipboardListIconLightSharp, ClipboardListIconRegular as ClipboardListIconRegularSharp, ClipboardListIconSolid as ClipboardListIconSolidSharp, ClipboardListIconThin as ClipboardListIconThinSharp } from "../static/sharp/c.js";
import { ClipboardListIconLight as ClipboardListIconLightSharpDuotone, ClipboardListIconRegular as ClipboardListIconRegularSharpDuotone, ClipboardListIconSolid as ClipboardListIconSolidSharpDuotone, ClipboardListIconThin as ClipboardListIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClipboardListIconLightClassic,
    "regular": ClipboardListIconRegularClassic,
    "solid": ClipboardListIconSolidClassic,
    "thin": ClipboardListIconThinClassic,
  },
  "duotone": {
    "default": ClipboardListIconDefaultDuotone,
    "light": ClipboardListIconLightDuotone,
    "regular": ClipboardListIconRegularDuotone,
    "thin": ClipboardListIconThinDuotone,
  },
  "sharp": {
    "light": ClipboardListIconLightSharp,
    "regular": ClipboardListIconRegularSharp,
    "solid": ClipboardListIconSolidSharp,
    "thin": ClipboardListIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClipboardListIconLightSharpDuotone,
    "regular": ClipboardListIconRegularSharpDuotone,
    "solid": ClipboardListIconSolidSharpDuotone,
    "thin": ClipboardListIconThinSharpDuotone,
  },
};

export const ClipboardListIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
