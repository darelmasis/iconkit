import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowRightFromFileIconLight as ArrowRightFromFileIconLightClassic, ArrowRightFromFileIconRegular as ArrowRightFromFileIconRegularClassic, ArrowRightFromFileIconSolid as ArrowRightFromFileIconSolidClassic, ArrowRightFromFileIconThin as ArrowRightFromFileIconThinClassic } from "../static/classic/a.js";
import { ArrowRightFromFileIconDefault as ArrowRightFromFileIconDefaultDuotone, ArrowRightFromFileIconLight as ArrowRightFromFileIconLightDuotone, ArrowRightFromFileIconRegular as ArrowRightFromFileIconRegularDuotone, ArrowRightFromFileIconThin as ArrowRightFromFileIconThinDuotone } from "../static/duotone/a.js";
import { ArrowRightFromFileIconLight as ArrowRightFromFileIconLightSharp, ArrowRightFromFileIconRegular as ArrowRightFromFileIconRegularSharp, ArrowRightFromFileIconSolid as ArrowRightFromFileIconSolidSharp, ArrowRightFromFileIconThin as ArrowRightFromFileIconThinSharp } from "../static/sharp/a.js";
import { ArrowRightFromFileIconLight as ArrowRightFromFileIconLightSharpDuotone, ArrowRightFromFileIconRegular as ArrowRightFromFileIconRegularSharpDuotone, ArrowRightFromFileIconSolid as ArrowRightFromFileIconSolidSharpDuotone, ArrowRightFromFileIconThin as ArrowRightFromFileIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowRightFromFileIconLightClassic,
    "regular": ArrowRightFromFileIconRegularClassic,
    "solid": ArrowRightFromFileIconSolidClassic,
    "thin": ArrowRightFromFileIconThinClassic,
  },
  "duotone": {
    "default": ArrowRightFromFileIconDefaultDuotone,
    "light": ArrowRightFromFileIconLightDuotone,
    "regular": ArrowRightFromFileIconRegularDuotone,
    "thin": ArrowRightFromFileIconThinDuotone,
  },
  "sharp": {
    "light": ArrowRightFromFileIconLightSharp,
    "regular": ArrowRightFromFileIconRegularSharp,
    "solid": ArrowRightFromFileIconSolidSharp,
    "thin": ArrowRightFromFileIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowRightFromFileIconLightSharpDuotone,
    "regular": ArrowRightFromFileIconRegularSharpDuotone,
    "solid": ArrowRightFromFileIconSolidSharpDuotone,
    "thin": ArrowRightFromFileIconThinSharpDuotone,
  },
};

export const ArrowRightFromFileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
