import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DeerIconLight as DeerIconLightClassic, DeerIconRegular as DeerIconRegularClassic, DeerIconSolid as DeerIconSolidClassic, DeerIconThin as DeerIconThinClassic } from "../static/classic/d.js";
import { DeerIconDefault as DeerIconDefaultDuotone, DeerIconLight as DeerIconLightDuotone, DeerIconRegular as DeerIconRegularDuotone, DeerIconThin as DeerIconThinDuotone } from "../static/duotone/d.js";
import { DeerIconLight as DeerIconLightSharp, DeerIconRegular as DeerIconRegularSharp, DeerIconSolid as DeerIconSolidSharp, DeerIconThin as DeerIconThinSharp } from "../static/sharp/d.js";
import { DeerIconLight as DeerIconLightSharpDuotone, DeerIconRegular as DeerIconRegularSharpDuotone, DeerIconSolid as DeerIconSolidSharpDuotone, DeerIconThin as DeerIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DeerIconLightClassic,
    "regular": DeerIconRegularClassic,
    "solid": DeerIconSolidClassic,
    "thin": DeerIconThinClassic,
  },
  "duotone": {
    "default": DeerIconDefaultDuotone,
    "light": DeerIconLightDuotone,
    "regular": DeerIconRegularDuotone,
    "thin": DeerIconThinDuotone,
  },
  "sharp": {
    "light": DeerIconLightSharp,
    "regular": DeerIconRegularSharp,
    "solid": DeerIconSolidSharp,
    "thin": DeerIconThinSharp,
  },
  "sharp-duotone": {
    "light": DeerIconLightSharpDuotone,
    "regular": DeerIconRegularSharpDuotone,
    "solid": DeerIconSolidSharpDuotone,
    "thin": DeerIconThinSharpDuotone,
  },
};

export const DeerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
