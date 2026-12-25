import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ApostropheIconLight as ApostropheIconLightClassic, ApostropheIconRegular as ApostropheIconRegularClassic, ApostropheIconSolid as ApostropheIconSolidClassic, ApostropheIconThin as ApostropheIconThinClassic } from "../static/classic/a.js";
import { ApostropheIconLight as ApostropheIconLightDuotone, ApostropheIconRegular as ApostropheIconRegularDuotone, ApostropheIconThin as ApostropheIconThinDuotone } from "../static/duotone/a.js";
import { ApostropheIconLight as ApostropheIconLightSharp, ApostropheIconRegular as ApostropheIconRegularSharp, ApostropheIconSolid as ApostropheIconSolidSharp, ApostropheIconThin as ApostropheIconThinSharp } from "../static/sharp/a.js";
import { ApostropheIconLight as ApostropheIconLightSharpDuotone, ApostropheIconRegular as ApostropheIconRegularSharpDuotone, ApostropheIconThin as ApostropheIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ApostropheIconLightClassic,
    "regular": ApostropheIconRegularClassic,
    "solid": ApostropheIconSolidClassic,
    "thin": ApostropheIconThinClassic,
  },
  "duotone": {
    "light": ApostropheIconLightDuotone,
    "regular": ApostropheIconRegularDuotone,
    "thin": ApostropheIconThinDuotone,
  },
  "sharp": {
    "light": ApostropheIconLightSharp,
    "regular": ApostropheIconRegularSharp,
    "solid": ApostropheIconSolidSharp,
    "thin": ApostropheIconThinSharp,
  },
  "sharp-duotone": {
    "light": ApostropheIconLightSharpDuotone,
    "regular": ApostropheIconRegularSharpDuotone,
    "thin": ApostropheIconThinSharpDuotone,
  },
};

export const ApostropheIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
