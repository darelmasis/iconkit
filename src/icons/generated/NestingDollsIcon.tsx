import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NestingDollsIconLight as NestingDollsIconLightClassic, NestingDollsIconRegular as NestingDollsIconRegularClassic, NestingDollsIconSolid as NestingDollsIconSolidClassic, NestingDollsIconThin as NestingDollsIconThinClassic } from "../static/classic/n.js";
import { NestingDollsIconDefault as NestingDollsIconDefaultDuotone, NestingDollsIconLight as NestingDollsIconLightDuotone, NestingDollsIconRegular as NestingDollsIconRegularDuotone, NestingDollsIconThin as NestingDollsIconThinDuotone } from "../static/duotone/n.js";
import { NestingDollsIconLight as NestingDollsIconLightSharp, NestingDollsIconRegular as NestingDollsIconRegularSharp, NestingDollsIconSolid as NestingDollsIconSolidSharp, NestingDollsIconThin as NestingDollsIconThinSharp } from "../static/sharp/n.js";
import { NestingDollsIconLight as NestingDollsIconLightSharpDuotone, NestingDollsIconRegular as NestingDollsIconRegularSharpDuotone, NestingDollsIconSolid as NestingDollsIconSolidSharpDuotone, NestingDollsIconThin as NestingDollsIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NestingDollsIconLightClassic,
    "regular": NestingDollsIconRegularClassic,
    "solid": NestingDollsIconSolidClassic,
    "thin": NestingDollsIconThinClassic,
  },
  "duotone": {
    "default": NestingDollsIconDefaultDuotone,
    "light": NestingDollsIconLightDuotone,
    "regular": NestingDollsIconRegularDuotone,
    "thin": NestingDollsIconThinDuotone,
  },
  "sharp": {
    "light": NestingDollsIconLightSharp,
    "regular": NestingDollsIconRegularSharp,
    "solid": NestingDollsIconSolidSharp,
    "thin": NestingDollsIconThinSharp,
  },
  "sharp-duotone": {
    "light": NestingDollsIconLightSharpDuotone,
    "regular": NestingDollsIconRegularSharpDuotone,
    "solid": NestingDollsIconSolidSharpDuotone,
    "thin": NestingDollsIconThinSharpDuotone,
  },
};

export const NestingDollsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
