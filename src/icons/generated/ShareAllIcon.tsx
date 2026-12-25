import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShareAllIconLight as ShareAllIconLightClassic, ShareAllIconRegular as ShareAllIconRegularClassic, ShareAllIconSolid as ShareAllIconSolidClassic, ShareAllIconThin as ShareAllIconThinClassic } from "../static/classic/s.js";
import { ShareAllIconDefault as ShareAllIconDefaultDuotone, ShareAllIconLight as ShareAllIconLightDuotone, ShareAllIconRegular as ShareAllIconRegularDuotone, ShareAllIconThin as ShareAllIconThinDuotone } from "../static/duotone/s.js";
import { ShareAllIconLight as ShareAllIconLightSharp, ShareAllIconRegular as ShareAllIconRegularSharp, ShareAllIconSolid as ShareAllIconSolidSharp, ShareAllIconThin as ShareAllIconThinSharp } from "../static/sharp/s.js";
import { ShareAllIconLight as ShareAllIconLightSharpDuotone, ShareAllIconRegular as ShareAllIconRegularSharpDuotone, ShareAllIconSolid as ShareAllIconSolidSharpDuotone, ShareAllIconThin as ShareAllIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShareAllIconLightClassic,
    "regular": ShareAllIconRegularClassic,
    "solid": ShareAllIconSolidClassic,
    "thin": ShareAllIconThinClassic,
  },
  "duotone": {
    "default": ShareAllIconDefaultDuotone,
    "light": ShareAllIconLightDuotone,
    "regular": ShareAllIconRegularDuotone,
    "thin": ShareAllIconThinDuotone,
  },
  "sharp": {
    "light": ShareAllIconLightSharp,
    "regular": ShareAllIconRegularSharp,
    "solid": ShareAllIconSolidSharp,
    "thin": ShareAllIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShareAllIconLightSharpDuotone,
    "regular": ShareAllIconRegularSharpDuotone,
    "solid": ShareAllIconSolidSharpDuotone,
    "thin": ShareAllIconThinSharpDuotone,
  },
};

export const ShareAllIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
