import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BadmintonIconLight as BadmintonIconLightClassic, BadmintonIconRegular as BadmintonIconRegularClassic, BadmintonIconSolid as BadmintonIconSolidClassic, BadmintonIconThin as BadmintonIconThinClassic } from "../static/classic/b.js";
import { BadmintonIconDefault as BadmintonIconDefaultDuotone, BadmintonIconLight as BadmintonIconLightDuotone, BadmintonIconRegular as BadmintonIconRegularDuotone, BadmintonIconThin as BadmintonIconThinDuotone } from "../static/duotone/b.js";
import { BadmintonIconLight as BadmintonIconLightSharp, BadmintonIconRegular as BadmintonIconRegularSharp, BadmintonIconSolid as BadmintonIconSolidSharp, BadmintonIconThin as BadmintonIconThinSharp } from "../static/sharp/b.js";
import { BadmintonIconLight as BadmintonIconLightSharpDuotone, BadmintonIconRegular as BadmintonIconRegularSharpDuotone, BadmintonIconSolid as BadmintonIconSolidSharpDuotone, BadmintonIconThin as BadmintonIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BadmintonIconLightClassic,
    "regular": BadmintonIconRegularClassic,
    "solid": BadmintonIconSolidClassic,
    "thin": BadmintonIconThinClassic,
  },
  "duotone": {
    "default": BadmintonIconDefaultDuotone,
    "light": BadmintonIconLightDuotone,
    "regular": BadmintonIconRegularDuotone,
    "thin": BadmintonIconThinDuotone,
  },
  "sharp": {
    "light": BadmintonIconLightSharp,
    "regular": BadmintonIconRegularSharp,
    "solid": BadmintonIconSolidSharp,
    "thin": BadmintonIconThinSharp,
  },
  "sharp-duotone": {
    "light": BadmintonIconLightSharpDuotone,
    "regular": BadmintonIconRegularSharpDuotone,
    "solid": BadmintonIconSolidSharpDuotone,
    "thin": BadmintonIconThinSharpDuotone,
  },
};

export const BadmintonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
