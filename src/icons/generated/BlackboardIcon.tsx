import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BlackboardIconLight as BlackboardIconLightClassic, BlackboardIconRegular as BlackboardIconRegularClassic, BlackboardIconSolid as BlackboardIconSolidClassic, BlackboardIconThin as BlackboardIconThinClassic } from "../static/classic/b.js";
import { BlackboardIconDefault as BlackboardIconDefaultDuotone, BlackboardIconLight as BlackboardIconLightDuotone, BlackboardIconRegular as BlackboardIconRegularDuotone, BlackboardIconThin as BlackboardIconThinDuotone } from "../static/duotone/b.js";
import { BlackboardIconLight as BlackboardIconLightSharp, BlackboardIconRegular as BlackboardIconRegularSharp, BlackboardIconSolid as BlackboardIconSolidSharp, BlackboardIconThin as BlackboardIconThinSharp } from "../static/sharp/b.js";
import { BlackboardIconLight as BlackboardIconLightSharpDuotone, BlackboardIconRegular as BlackboardIconRegularSharpDuotone, BlackboardIconSolid as BlackboardIconSolidSharpDuotone, BlackboardIconThin as BlackboardIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BlackboardIconLightClassic,
    "regular": BlackboardIconRegularClassic,
    "solid": BlackboardIconSolidClassic,
    "thin": BlackboardIconThinClassic,
  },
  "duotone": {
    "default": BlackboardIconDefaultDuotone,
    "light": BlackboardIconLightDuotone,
    "regular": BlackboardIconRegularDuotone,
    "thin": BlackboardIconThinDuotone,
  },
  "sharp": {
    "light": BlackboardIconLightSharp,
    "regular": BlackboardIconRegularSharp,
    "solid": BlackboardIconSolidSharp,
    "thin": BlackboardIconThinSharp,
  },
  "sharp-duotone": {
    "light": BlackboardIconLightSharpDuotone,
    "regular": BlackboardIconRegularSharpDuotone,
    "solid": BlackboardIconSolidSharpDuotone,
    "thin": BlackboardIconThinSharpDuotone,
  },
};

export const BlackboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
