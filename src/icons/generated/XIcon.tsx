import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { XIconLight as XIconLightClassic, XIconRegular as XIconRegularClassic, XIconSolid as XIconSolidClassic, XIconThin as XIconThinClassic } from "../static/classic/x.js";
import { XIconLight as XIconLightDuotone, XIconRegular as XIconRegularDuotone, XIconThin as XIconThinDuotone } from "../static/duotone/x.js";
import { XIconLight as XIconLightSharp, XIconRegular as XIconRegularSharp, XIconSolid as XIconSolidSharp, XIconThin as XIconThinSharp } from "../static/sharp/x.js";
import { XIconLight as XIconLightSharpDuotone, XIconRegular as XIconRegularSharpDuotone, XIconThin as XIconThinSharpDuotone } from "../static/sharp-duotone/x.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": XIconLightClassic,
    "regular": XIconRegularClassic,
    "solid": XIconSolidClassic,
    "thin": XIconThinClassic,
  },
  "duotone": {
    "light": XIconLightDuotone,
    "regular": XIconRegularDuotone,
    "thin": XIconThinDuotone,
  },
  "sharp": {
    "light": XIconLightSharp,
    "regular": XIconRegularSharp,
    "solid": XIconSolidSharp,
    "thin": XIconThinSharp,
  },
  "sharp-duotone": {
    "light": XIconLightSharpDuotone,
    "regular": XIconRegularSharpDuotone,
    "thin": XIconThinSharpDuotone,
  },
};

export const XIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
