import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { XmarkLargeIconLight as XmarkLargeIconLightClassic, XmarkLargeIconRegular as XmarkLargeIconRegularClassic, XmarkLargeIconSolid as XmarkLargeIconSolidClassic, XmarkLargeIconThin as XmarkLargeIconThinClassic } from "../static/classic/x.js";
import { XmarkLargeIconLight as XmarkLargeIconLightDuotone, XmarkLargeIconRegular as XmarkLargeIconRegularDuotone, XmarkLargeIconThin as XmarkLargeIconThinDuotone } from "../static/duotone/x.js";
import { XmarkLargeIconLight as XmarkLargeIconLightSharp, XmarkLargeIconRegular as XmarkLargeIconRegularSharp, XmarkLargeIconSolid as XmarkLargeIconSolidSharp, XmarkLargeIconThin as XmarkLargeIconThinSharp } from "../static/sharp/x.js";
import { XmarkLargeIconLight as XmarkLargeIconLightSharpDuotone, XmarkLargeIconRegular as XmarkLargeIconRegularSharpDuotone, XmarkLargeIconThin as XmarkLargeIconThinSharpDuotone } from "../static/sharp-duotone/x.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": XmarkLargeIconLightClassic,
    "regular": XmarkLargeIconRegularClassic,
    "solid": XmarkLargeIconSolidClassic,
    "thin": XmarkLargeIconThinClassic,
  },
  "duotone": {
    "light": XmarkLargeIconLightDuotone,
    "regular": XmarkLargeIconRegularDuotone,
    "thin": XmarkLargeIconThinDuotone,
  },
  "sharp": {
    "light": XmarkLargeIconLightSharp,
    "regular": XmarkLargeIconRegularSharp,
    "solid": XmarkLargeIconSolidSharp,
    "thin": XmarkLargeIconThinSharp,
  },
  "sharp-duotone": {
    "light": XmarkLargeIconLightSharpDuotone,
    "regular": XmarkLargeIconRegularSharpDuotone,
    "thin": XmarkLargeIconThinSharpDuotone,
  },
};

export const XmarkLargeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
