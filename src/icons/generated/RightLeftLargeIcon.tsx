import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RightLeftLargeIconLight as RightLeftLargeIconLightClassic, RightLeftLargeIconRegular as RightLeftLargeIconRegularClassic, RightLeftLargeIconSolid as RightLeftLargeIconSolidClassic, RightLeftLargeIconThin as RightLeftLargeIconThinClassic } from "../static/classic/r.js";
import { RightLeftLargeIconDefault as RightLeftLargeIconDefaultDuotone, RightLeftLargeIconLight as RightLeftLargeIconLightDuotone, RightLeftLargeIconRegular as RightLeftLargeIconRegularDuotone, RightLeftLargeIconThin as RightLeftLargeIconThinDuotone } from "../static/duotone/r.js";
import { RightLeftLargeIconLight as RightLeftLargeIconLightSharp, RightLeftLargeIconRegular as RightLeftLargeIconRegularSharp, RightLeftLargeIconSolid as RightLeftLargeIconSolidSharp, RightLeftLargeIconThin as RightLeftLargeIconThinSharp } from "../static/sharp/r.js";
import { RightLeftLargeIconLight as RightLeftLargeIconLightSharpDuotone, RightLeftLargeIconRegular as RightLeftLargeIconRegularSharpDuotone, RightLeftLargeIconSolid as RightLeftLargeIconSolidSharpDuotone, RightLeftLargeIconThin as RightLeftLargeIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RightLeftLargeIconLightClassic,
    "regular": RightLeftLargeIconRegularClassic,
    "solid": RightLeftLargeIconSolidClassic,
    "thin": RightLeftLargeIconThinClassic,
  },
  "duotone": {
    "default": RightLeftLargeIconDefaultDuotone,
    "light": RightLeftLargeIconLightDuotone,
    "regular": RightLeftLargeIconRegularDuotone,
    "thin": RightLeftLargeIconThinDuotone,
  },
  "sharp": {
    "light": RightLeftLargeIconLightSharp,
    "regular": RightLeftLargeIconRegularSharp,
    "solid": RightLeftLargeIconSolidSharp,
    "thin": RightLeftLargeIconThinSharp,
  },
  "sharp-duotone": {
    "light": RightLeftLargeIconLightSharpDuotone,
    "regular": RightLeftLargeIconRegularSharpDuotone,
    "solid": RightLeftLargeIconSolidSharpDuotone,
    "thin": RightLeftLargeIconThinSharpDuotone,
  },
};

export const RightLeftLargeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
