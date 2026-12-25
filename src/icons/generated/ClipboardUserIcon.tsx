import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClipboardUserIconLight as ClipboardUserIconLightClassic, ClipboardUserIconRegular as ClipboardUserIconRegularClassic, ClipboardUserIconSolid as ClipboardUserIconSolidClassic, ClipboardUserIconThin as ClipboardUserIconThinClassic } from "../static/classic/c.js";
import { ClipboardUserIconDefault as ClipboardUserIconDefaultDuotone, ClipboardUserIconLight as ClipboardUserIconLightDuotone, ClipboardUserIconRegular as ClipboardUserIconRegularDuotone, ClipboardUserIconThin as ClipboardUserIconThinDuotone } from "../static/duotone/c.js";
import { ClipboardUserIconLight as ClipboardUserIconLightSharp, ClipboardUserIconRegular as ClipboardUserIconRegularSharp, ClipboardUserIconSolid as ClipboardUserIconSolidSharp, ClipboardUserIconThin as ClipboardUserIconThinSharp } from "../static/sharp/c.js";
import { ClipboardUserIconLight as ClipboardUserIconLightSharpDuotone, ClipboardUserIconRegular as ClipboardUserIconRegularSharpDuotone, ClipboardUserIconSolid as ClipboardUserIconSolidSharpDuotone, ClipboardUserIconThin as ClipboardUserIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClipboardUserIconLightClassic,
    "regular": ClipboardUserIconRegularClassic,
    "solid": ClipboardUserIconSolidClassic,
    "thin": ClipboardUserIconThinClassic,
  },
  "duotone": {
    "default": ClipboardUserIconDefaultDuotone,
    "light": ClipboardUserIconLightDuotone,
    "regular": ClipboardUserIconRegularDuotone,
    "thin": ClipboardUserIconThinDuotone,
  },
  "sharp": {
    "light": ClipboardUserIconLightSharp,
    "regular": ClipboardUserIconRegularSharp,
    "solid": ClipboardUserIconSolidSharp,
    "thin": ClipboardUserIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClipboardUserIconLightSharpDuotone,
    "regular": ClipboardUserIconRegularSharpDuotone,
    "solid": ClipboardUserIconSolidSharpDuotone,
    "thin": ClipboardUserIconThinSharpDuotone,
  },
};

export const ClipboardUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
