import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SheepIconLight as SheepIconLightClassic, SheepIconRegular as SheepIconRegularClassic, SheepIconSolid as SheepIconSolidClassic, SheepIconThin as SheepIconThinClassic } from "../static/classic/s.js";
import { SheepIconDefault as SheepIconDefaultDuotone, SheepIconLight as SheepIconLightDuotone, SheepIconRegular as SheepIconRegularDuotone, SheepIconThin as SheepIconThinDuotone } from "../static/duotone/s.js";
import { SheepIconLight as SheepIconLightSharp, SheepIconRegular as SheepIconRegularSharp, SheepIconSolid as SheepIconSolidSharp, SheepIconThin as SheepIconThinSharp } from "../static/sharp/s.js";
import { SheepIconLight as SheepIconLightSharpDuotone, SheepIconRegular as SheepIconRegularSharpDuotone, SheepIconSolid as SheepIconSolidSharpDuotone, SheepIconThin as SheepIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SheepIconLightClassic,
    "regular": SheepIconRegularClassic,
    "solid": SheepIconSolidClassic,
    "thin": SheepIconThinClassic,
  },
  "duotone": {
    "default": SheepIconDefaultDuotone,
    "light": SheepIconLightDuotone,
    "regular": SheepIconRegularDuotone,
    "thin": SheepIconThinDuotone,
  },
  "sharp": {
    "light": SheepIconLightSharp,
    "regular": SheepIconRegularSharp,
    "solid": SheepIconSolidSharp,
    "thin": SheepIconThinSharp,
  },
  "sharp-duotone": {
    "light": SheepIconLightSharpDuotone,
    "regular": SheepIconRegularSharpDuotone,
    "solid": SheepIconSolidSharpDuotone,
    "thin": SheepIconThinSharpDuotone,
  },
};

export const SheepIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
