import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BlanketIconLight as BlanketIconLightClassic, BlanketIconRegular as BlanketIconRegularClassic, BlanketIconSolid as BlanketIconSolidClassic, BlanketIconThin as BlanketIconThinClassic } from "../static/classic/b.js";
import { BlanketIconDefault as BlanketIconDefaultDuotone, BlanketIconLight as BlanketIconLightDuotone, BlanketIconRegular as BlanketIconRegularDuotone, BlanketIconThin as BlanketIconThinDuotone } from "../static/duotone/b.js";
import { BlanketIconLight as BlanketIconLightSharp, BlanketIconRegular as BlanketIconRegularSharp, BlanketIconSolid as BlanketIconSolidSharp, BlanketIconThin as BlanketIconThinSharp } from "../static/sharp/b.js";
import { BlanketIconLight as BlanketIconLightSharpDuotone, BlanketIconRegular as BlanketIconRegularSharpDuotone, BlanketIconSolid as BlanketIconSolidSharpDuotone, BlanketIconThin as BlanketIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BlanketIconLightClassic,
    "regular": BlanketIconRegularClassic,
    "solid": BlanketIconSolidClassic,
    "thin": BlanketIconThinClassic,
  },
  "duotone": {
    "default": BlanketIconDefaultDuotone,
    "light": BlanketIconLightDuotone,
    "regular": BlanketIconRegularDuotone,
    "thin": BlanketIconThinDuotone,
  },
  "sharp": {
    "light": BlanketIconLightSharp,
    "regular": BlanketIconRegularSharp,
    "solid": BlanketIconSolidSharp,
    "thin": BlanketIconThinSharp,
  },
  "sharp-duotone": {
    "light": BlanketIconLightSharpDuotone,
    "regular": BlanketIconRegularSharpDuotone,
    "solid": BlanketIconSolidSharpDuotone,
    "thin": BlanketIconThinSharpDuotone,
  },
};

export const BlanketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
