import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClipboardExclamationIconLight as ClipboardExclamationIconLightClassic, ClipboardExclamationIconRegular as ClipboardExclamationIconRegularClassic, ClipboardExclamationIconSolid as ClipboardExclamationIconSolidClassic, ClipboardExclamationIconThin as ClipboardExclamationIconThinClassic } from "../static/classic/c.js";
import { ClipboardExclamationIconDefault as ClipboardExclamationIconDefaultDuotone, ClipboardExclamationIconLight as ClipboardExclamationIconLightDuotone, ClipboardExclamationIconRegular as ClipboardExclamationIconRegularDuotone, ClipboardExclamationIconThin as ClipboardExclamationIconThinDuotone } from "../static/duotone/c.js";
import { ClipboardExclamationIconLight as ClipboardExclamationIconLightSharp, ClipboardExclamationIconRegular as ClipboardExclamationIconRegularSharp, ClipboardExclamationIconSolid as ClipboardExclamationIconSolidSharp, ClipboardExclamationIconThin as ClipboardExclamationIconThinSharp } from "../static/sharp/c.js";
import { ClipboardExclamationIconLight as ClipboardExclamationIconLightSharpDuotone, ClipboardExclamationIconRegular as ClipboardExclamationIconRegularSharpDuotone, ClipboardExclamationIconSolid as ClipboardExclamationIconSolidSharpDuotone, ClipboardExclamationIconThin as ClipboardExclamationIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClipboardExclamationIconLightClassic,
    "regular": ClipboardExclamationIconRegularClassic,
    "solid": ClipboardExclamationIconSolidClassic,
    "thin": ClipboardExclamationIconThinClassic,
  },
  "duotone": {
    "default": ClipboardExclamationIconDefaultDuotone,
    "light": ClipboardExclamationIconLightDuotone,
    "regular": ClipboardExclamationIconRegularDuotone,
    "thin": ClipboardExclamationIconThinDuotone,
  },
  "sharp": {
    "light": ClipboardExclamationIconLightSharp,
    "regular": ClipboardExclamationIconRegularSharp,
    "solid": ClipboardExclamationIconSolidSharp,
    "thin": ClipboardExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClipboardExclamationIconLightSharpDuotone,
    "regular": ClipboardExclamationIconRegularSharpDuotone,
    "solid": ClipboardExclamationIconSolidSharpDuotone,
    "thin": ClipboardExclamationIconThinSharpDuotone,
  },
};

export const ClipboardExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
