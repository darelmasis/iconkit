import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowRightToFileIconLight as ArrowRightToFileIconLightClassic, ArrowRightToFileIconRegular as ArrowRightToFileIconRegularClassic, ArrowRightToFileIconSolid as ArrowRightToFileIconSolidClassic, ArrowRightToFileIconThin as ArrowRightToFileIconThinClassic } from "../static/classic/a.js";
import { ArrowRightToFileIconDefault as ArrowRightToFileIconDefaultDuotone, ArrowRightToFileIconLight as ArrowRightToFileIconLightDuotone, ArrowRightToFileIconRegular as ArrowRightToFileIconRegularDuotone, ArrowRightToFileIconThin as ArrowRightToFileIconThinDuotone } from "../static/duotone/a.js";
import { ArrowRightToFileIconLight as ArrowRightToFileIconLightSharp, ArrowRightToFileIconRegular as ArrowRightToFileIconRegularSharp, ArrowRightToFileIconSolid as ArrowRightToFileIconSolidSharp, ArrowRightToFileIconThin as ArrowRightToFileIconThinSharp } from "../static/sharp/a.js";
import { ArrowRightToFileIconLight as ArrowRightToFileIconLightSharpDuotone, ArrowRightToFileIconRegular as ArrowRightToFileIconRegularSharpDuotone, ArrowRightToFileIconSolid as ArrowRightToFileIconSolidSharpDuotone, ArrowRightToFileIconThin as ArrowRightToFileIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowRightToFileIconLightClassic,
    "regular": ArrowRightToFileIconRegularClassic,
    "solid": ArrowRightToFileIconSolidClassic,
    "thin": ArrowRightToFileIconThinClassic,
  },
  "duotone": {
    "default": ArrowRightToFileIconDefaultDuotone,
    "light": ArrowRightToFileIconLightDuotone,
    "regular": ArrowRightToFileIconRegularDuotone,
    "thin": ArrowRightToFileIconThinDuotone,
  },
  "sharp": {
    "light": ArrowRightToFileIconLightSharp,
    "regular": ArrowRightToFileIconRegularSharp,
    "solid": ArrowRightToFileIconSolidSharp,
    "thin": ArrowRightToFileIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowRightToFileIconLightSharpDuotone,
    "regular": ArrowRightToFileIconRegularSharpDuotone,
    "solid": ArrowRightToFileIconSolidSharpDuotone,
    "thin": ArrowRightToFileIconThinSharpDuotone,
  },
};

export const ArrowRightToFileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
