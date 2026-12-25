import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BIconLight as BIconLightClassic, BIconRegular as BIconRegularClassic, BIconSolid as BIconSolidClassic, BIconThin as BIconThinClassic } from "../static/classic/b.js";
import { BIconLight as BIconLightDuotone, BIconRegular as BIconRegularDuotone, BIconThin as BIconThinDuotone } from "../static/duotone/b.js";
import { BIconLight as BIconLightSharp, BIconRegular as BIconRegularSharp, BIconSolid as BIconSolidSharp, BIconThin as BIconThinSharp } from "../static/sharp/b.js";
import { BIconLight as BIconLightSharpDuotone, BIconRegular as BIconRegularSharpDuotone, BIconThin as BIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BIconLightClassic,
    "regular": BIconRegularClassic,
    "solid": BIconSolidClassic,
    "thin": BIconThinClassic,
  },
  "duotone": {
    "light": BIconLightDuotone,
    "regular": BIconRegularDuotone,
    "thin": BIconThinDuotone,
  },
  "sharp": {
    "light": BIconLightSharp,
    "regular": BIconRegularSharp,
    "solid": BIconSolidSharp,
    "thin": BIconThinSharp,
  },
  "sharp-duotone": {
    "light": BIconLightSharpDuotone,
    "regular": BIconRegularSharpDuotone,
    "thin": BIconThinSharpDuotone,
  },
};

export const BIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
