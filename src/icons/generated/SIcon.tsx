import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SIconLight as SIconLightClassic, SIconRegular as SIconRegularClassic, SIconSolid as SIconSolidClassic, SIconThin as SIconThinClassic } from "../static/classic/s.js";
import { SIconLight as SIconLightDuotone, SIconRegular as SIconRegularDuotone, SIconThin as SIconThinDuotone } from "../static/duotone/s.js";
import { SIconLight as SIconLightSharp, SIconRegular as SIconRegularSharp, SIconSolid as SIconSolidSharp, SIconThin as SIconThinSharp } from "../static/sharp/s.js";
import { SIconLight as SIconLightSharpDuotone, SIconRegular as SIconRegularSharpDuotone, SIconThin as SIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SIconLightClassic,
    "regular": SIconRegularClassic,
    "solid": SIconSolidClassic,
    "thin": SIconThinClassic,
  },
  "duotone": {
    "light": SIconLightDuotone,
    "regular": SIconRegularDuotone,
    "thin": SIconThinDuotone,
  },
  "sharp": {
    "light": SIconLightSharp,
    "regular": SIconRegularSharp,
    "solid": SIconSolidSharp,
    "thin": SIconThinSharp,
  },
  "sharp-duotone": {
    "light": SIconLightSharpDuotone,
    "regular": SIconRegularSharpDuotone,
    "thin": SIconThinSharpDuotone,
  },
};

export const SIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
