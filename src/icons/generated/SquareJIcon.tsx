import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareJIconLight as SquareJIconLightClassic, SquareJIconRegular as SquareJIconRegularClassic, SquareJIconSolid as SquareJIconSolidClassic, SquareJIconThin as SquareJIconThinClassic } from "../static/classic/s.js";
import { SquareJIconDefault as SquareJIconDefaultDuotone, SquareJIconLight as SquareJIconLightDuotone, SquareJIconRegular as SquareJIconRegularDuotone, SquareJIconThin as SquareJIconThinDuotone } from "../static/duotone/s.js";
import { SquareJIconLight as SquareJIconLightSharp, SquareJIconRegular as SquareJIconRegularSharp, SquareJIconSolid as SquareJIconSolidSharp, SquareJIconThin as SquareJIconThinSharp } from "../static/sharp/s.js";
import { SquareJIconLight as SquareJIconLightSharpDuotone, SquareJIconRegular as SquareJIconRegularSharpDuotone, SquareJIconSolid as SquareJIconSolidSharpDuotone, SquareJIconThin as SquareJIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareJIconLightClassic,
    "regular": SquareJIconRegularClassic,
    "solid": SquareJIconSolidClassic,
    "thin": SquareJIconThinClassic,
  },
  "duotone": {
    "default": SquareJIconDefaultDuotone,
    "light": SquareJIconLightDuotone,
    "regular": SquareJIconRegularDuotone,
    "thin": SquareJIconThinDuotone,
  },
  "sharp": {
    "light": SquareJIconLightSharp,
    "regular": SquareJIconRegularSharp,
    "solid": SquareJIconSolidSharp,
    "thin": SquareJIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareJIconLightSharpDuotone,
    "regular": SquareJIconRegularSharpDuotone,
    "solid": SquareJIconSolidSharpDuotone,
    "thin": SquareJIconThinSharpDuotone,
  },
};

export const SquareJIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
