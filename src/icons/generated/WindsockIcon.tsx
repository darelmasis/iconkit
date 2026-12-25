import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WindsockIconLight as WindsockIconLightClassic, WindsockIconRegular as WindsockIconRegularClassic, WindsockIconSolid as WindsockIconSolidClassic, WindsockIconThin as WindsockIconThinClassic } from "../static/classic/w.js";
import { WindsockIconDefault as WindsockIconDefaultDuotone, WindsockIconLight as WindsockIconLightDuotone, WindsockIconRegular as WindsockIconRegularDuotone, WindsockIconThin as WindsockIconThinDuotone } from "../static/duotone/w.js";
import { WindsockIconLight as WindsockIconLightSharp, WindsockIconRegular as WindsockIconRegularSharp, WindsockIconSolid as WindsockIconSolidSharp, WindsockIconThin as WindsockIconThinSharp } from "../static/sharp/w.js";
import { WindsockIconLight as WindsockIconLightSharpDuotone, WindsockIconRegular as WindsockIconRegularSharpDuotone, WindsockIconSolid as WindsockIconSolidSharpDuotone, WindsockIconThin as WindsockIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WindsockIconLightClassic,
    "regular": WindsockIconRegularClassic,
    "solid": WindsockIconSolidClassic,
    "thin": WindsockIconThinClassic,
  },
  "duotone": {
    "default": WindsockIconDefaultDuotone,
    "light": WindsockIconLightDuotone,
    "regular": WindsockIconRegularDuotone,
    "thin": WindsockIconThinDuotone,
  },
  "sharp": {
    "light": WindsockIconLightSharp,
    "regular": WindsockIconRegularSharp,
    "solid": WindsockIconSolidSharp,
    "thin": WindsockIconThinSharp,
  },
  "sharp-duotone": {
    "light": WindsockIconLightSharpDuotone,
    "regular": WindsockIconRegularSharpDuotone,
    "solid": WindsockIconSolidSharpDuotone,
    "thin": WindsockIconThinSharpDuotone,
  },
};

export const WindsockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
