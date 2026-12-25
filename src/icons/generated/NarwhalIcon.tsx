import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NarwhalIconLight as NarwhalIconLightClassic, NarwhalIconRegular as NarwhalIconRegularClassic, NarwhalIconSolid as NarwhalIconSolidClassic, NarwhalIconThin as NarwhalIconThinClassic } from "../static/classic/n.js";
import { NarwhalIconDefault as NarwhalIconDefaultDuotone, NarwhalIconLight as NarwhalIconLightDuotone, NarwhalIconRegular as NarwhalIconRegularDuotone, NarwhalIconThin as NarwhalIconThinDuotone } from "../static/duotone/n.js";
import { NarwhalIconLight as NarwhalIconLightSharp, NarwhalIconRegular as NarwhalIconRegularSharp, NarwhalIconSolid as NarwhalIconSolidSharp, NarwhalIconThin as NarwhalIconThinSharp } from "../static/sharp/n.js";
import { NarwhalIconLight as NarwhalIconLightSharpDuotone, NarwhalIconRegular as NarwhalIconRegularSharpDuotone, NarwhalIconSolid as NarwhalIconSolidSharpDuotone, NarwhalIconThin as NarwhalIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NarwhalIconLightClassic,
    "regular": NarwhalIconRegularClassic,
    "solid": NarwhalIconSolidClassic,
    "thin": NarwhalIconThinClassic,
  },
  "duotone": {
    "default": NarwhalIconDefaultDuotone,
    "light": NarwhalIconLightDuotone,
    "regular": NarwhalIconRegularDuotone,
    "thin": NarwhalIconThinDuotone,
  },
  "sharp": {
    "light": NarwhalIconLightSharp,
    "regular": NarwhalIconRegularSharp,
    "solid": NarwhalIconSolidSharp,
    "thin": NarwhalIconThinSharp,
  },
  "sharp-duotone": {
    "light": NarwhalIconLightSharpDuotone,
    "regular": NarwhalIconRegularSharpDuotone,
    "solid": NarwhalIconSolidSharpDuotone,
    "thin": NarwhalIconThinSharpDuotone,
  },
};

export const NarwhalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
