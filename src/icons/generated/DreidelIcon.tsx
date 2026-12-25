import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DreidelIconLight as DreidelIconLightClassic, DreidelIconRegular as DreidelIconRegularClassic, DreidelIconSolid as DreidelIconSolidClassic, DreidelIconThin as DreidelIconThinClassic } from "../static/classic/d.js";
import { DreidelIconDefault as DreidelIconDefaultDuotone, DreidelIconLight as DreidelIconLightDuotone, DreidelIconRegular as DreidelIconRegularDuotone, DreidelIconThin as DreidelIconThinDuotone } from "../static/duotone/d.js";
import { DreidelIconLight as DreidelIconLightSharp, DreidelIconRegular as DreidelIconRegularSharp, DreidelIconSolid as DreidelIconSolidSharp, DreidelIconThin as DreidelIconThinSharp } from "../static/sharp/d.js";
import { DreidelIconLight as DreidelIconLightSharpDuotone, DreidelIconRegular as DreidelIconRegularSharpDuotone, DreidelIconSolid as DreidelIconSolidSharpDuotone, DreidelIconThin as DreidelIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DreidelIconLightClassic,
    "regular": DreidelIconRegularClassic,
    "solid": DreidelIconSolidClassic,
    "thin": DreidelIconThinClassic,
  },
  "duotone": {
    "default": DreidelIconDefaultDuotone,
    "light": DreidelIconLightDuotone,
    "regular": DreidelIconRegularDuotone,
    "thin": DreidelIconThinDuotone,
  },
  "sharp": {
    "light": DreidelIconLightSharp,
    "regular": DreidelIconRegularSharp,
    "solid": DreidelIconSolidSharp,
    "thin": DreidelIconThinSharp,
  },
  "sharp-duotone": {
    "light": DreidelIconLightSharpDuotone,
    "regular": DreidelIconRegularSharpDuotone,
    "solid": DreidelIconSolidSharpDuotone,
    "thin": DreidelIconThinSharpDuotone,
  },
};

export const DreidelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
