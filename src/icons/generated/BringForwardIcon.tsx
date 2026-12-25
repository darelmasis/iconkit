import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BringForwardIconLight as BringForwardIconLightClassic, BringForwardIconRegular as BringForwardIconRegularClassic, BringForwardIconSolid as BringForwardIconSolidClassic, BringForwardIconThin as BringForwardIconThinClassic } from "../static/classic/b.js";
import { BringForwardIconDefault as BringForwardIconDefaultDuotone, BringForwardIconLight as BringForwardIconLightDuotone, BringForwardIconRegular as BringForwardIconRegularDuotone, BringForwardIconThin as BringForwardIconThinDuotone } from "../static/duotone/b.js";
import { BringForwardIconLight as BringForwardIconLightSharp, BringForwardIconRegular as BringForwardIconRegularSharp, BringForwardIconSolid as BringForwardIconSolidSharp, BringForwardIconThin as BringForwardIconThinSharp } from "../static/sharp/b.js";
import { BringForwardIconLight as BringForwardIconLightSharpDuotone, BringForwardIconRegular as BringForwardIconRegularSharpDuotone, BringForwardIconSolid as BringForwardIconSolidSharpDuotone, BringForwardIconThin as BringForwardIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BringForwardIconLightClassic,
    "regular": BringForwardIconRegularClassic,
    "solid": BringForwardIconSolidClassic,
    "thin": BringForwardIconThinClassic,
  },
  "duotone": {
    "default": BringForwardIconDefaultDuotone,
    "light": BringForwardIconLightDuotone,
    "regular": BringForwardIconRegularDuotone,
    "thin": BringForwardIconThinDuotone,
  },
  "sharp": {
    "light": BringForwardIconLightSharp,
    "regular": BringForwardIconRegularSharp,
    "solid": BringForwardIconSolidSharp,
    "thin": BringForwardIconThinSharp,
  },
  "sharp-duotone": {
    "light": BringForwardIconLightSharpDuotone,
    "regular": BringForwardIconRegularSharpDuotone,
    "solid": BringForwardIconSolidSharpDuotone,
    "thin": BringForwardIconThinSharpDuotone,
  },
};

export const BringForwardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
