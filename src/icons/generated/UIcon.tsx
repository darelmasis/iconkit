import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UIconLight as UIconLightClassic, UIconRegular as UIconRegularClassic, UIconSolid as UIconSolidClassic, UIconThin as UIconThinClassic } from "../static/classic/u.js";
import { UIconLight as UIconLightDuotone, UIconRegular as UIconRegularDuotone, UIconThin as UIconThinDuotone } from "../static/duotone/u.js";
import { UIconLight as UIconLightSharp, UIconRegular as UIconRegularSharp, UIconSolid as UIconSolidSharp, UIconThin as UIconThinSharp } from "../static/sharp/u.js";
import { UIconLight as UIconLightSharpDuotone, UIconRegular as UIconRegularSharpDuotone, UIconThin as UIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UIconLightClassic,
    "regular": UIconRegularClassic,
    "solid": UIconSolidClassic,
    "thin": UIconThinClassic,
  },
  "duotone": {
    "light": UIconLightDuotone,
    "regular": UIconRegularDuotone,
    "thin": UIconThinDuotone,
  },
  "sharp": {
    "light": UIconLightSharp,
    "regular": UIconRegularSharp,
    "solid": UIconSolidSharp,
    "thin": UIconThinSharp,
  },
  "sharp-duotone": {
    "light": UIconLightSharpDuotone,
    "regular": UIconRegularSharpDuotone,
    "thin": UIconThinSharpDuotone,
  },
};

export const UIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
