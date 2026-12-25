import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BarnIconLight as BarnIconLightClassic, BarnIconRegular as BarnIconRegularClassic, BarnIconSolid as BarnIconSolidClassic, BarnIconThin as BarnIconThinClassic } from "../static/classic/b.js";
import { BarnIconDefault as BarnIconDefaultDuotone, BarnIconLight as BarnIconLightDuotone, BarnIconRegular as BarnIconRegularDuotone, BarnIconThin as BarnIconThinDuotone } from "../static/duotone/b.js";
import { BarnIconLight as BarnIconLightSharp, BarnIconRegular as BarnIconRegularSharp, BarnIconSolid as BarnIconSolidSharp, BarnIconThin as BarnIconThinSharp } from "../static/sharp/b.js";
import { BarnIconLight as BarnIconLightSharpDuotone, BarnIconRegular as BarnIconRegularSharpDuotone, BarnIconSolid as BarnIconSolidSharpDuotone, BarnIconThin as BarnIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BarnIconLightClassic,
    "regular": BarnIconRegularClassic,
    "solid": BarnIconSolidClassic,
    "thin": BarnIconThinClassic,
  },
  "duotone": {
    "default": BarnIconDefaultDuotone,
    "light": BarnIconLightDuotone,
    "regular": BarnIconRegularDuotone,
    "thin": BarnIconThinDuotone,
  },
  "sharp": {
    "light": BarnIconLightSharp,
    "regular": BarnIconRegularSharp,
    "solid": BarnIconSolidSharp,
    "thin": BarnIconThinSharp,
  },
  "sharp-duotone": {
    "light": BarnIconLightSharpDuotone,
    "regular": BarnIconRegularSharpDuotone,
    "solid": BarnIconSolidSharpDuotone,
    "thin": BarnIconThinSharpDuotone,
  },
};

export const BarnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
