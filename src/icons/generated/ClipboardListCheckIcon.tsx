import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClipboardListCheckIconLight as ClipboardListCheckIconLightClassic, ClipboardListCheckIconRegular as ClipboardListCheckIconRegularClassic, ClipboardListCheckIconSolid as ClipboardListCheckIconSolidClassic, ClipboardListCheckIconThin as ClipboardListCheckIconThinClassic } from "../static/classic/c.js";
import { ClipboardListCheckIconDefault as ClipboardListCheckIconDefaultDuotone, ClipboardListCheckIconLight as ClipboardListCheckIconLightDuotone, ClipboardListCheckIconRegular as ClipboardListCheckIconRegularDuotone, ClipboardListCheckIconThin as ClipboardListCheckIconThinDuotone } from "../static/duotone/c.js";
import { ClipboardListCheckIconLight as ClipboardListCheckIconLightSharp, ClipboardListCheckIconRegular as ClipboardListCheckIconRegularSharp, ClipboardListCheckIconSolid as ClipboardListCheckIconSolidSharp, ClipboardListCheckIconThin as ClipboardListCheckIconThinSharp } from "../static/sharp/c.js";
import { ClipboardListCheckIconLight as ClipboardListCheckIconLightSharpDuotone, ClipboardListCheckIconRegular as ClipboardListCheckIconRegularSharpDuotone, ClipboardListCheckIconSolid as ClipboardListCheckIconSolidSharpDuotone, ClipboardListCheckIconThin as ClipboardListCheckIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClipboardListCheckIconLightClassic,
    "regular": ClipboardListCheckIconRegularClassic,
    "solid": ClipboardListCheckIconSolidClassic,
    "thin": ClipboardListCheckIconThinClassic,
  },
  "duotone": {
    "default": ClipboardListCheckIconDefaultDuotone,
    "light": ClipboardListCheckIconLightDuotone,
    "regular": ClipboardListCheckIconRegularDuotone,
    "thin": ClipboardListCheckIconThinDuotone,
  },
  "sharp": {
    "light": ClipboardListCheckIconLightSharp,
    "regular": ClipboardListCheckIconRegularSharp,
    "solid": ClipboardListCheckIconSolidSharp,
    "thin": ClipboardListCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClipboardListCheckIconLightSharpDuotone,
    "regular": ClipboardListCheckIconRegularSharpDuotone,
    "solid": ClipboardListCheckIconSolidSharpDuotone,
    "thin": ClipboardListCheckIconThinSharpDuotone,
  },
};

export const ClipboardListCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
