import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUTurnRightUpIconLight as ArrowUTurnRightUpIconLightClassic, ArrowUTurnRightUpIconRegular as ArrowUTurnRightUpIconRegularClassic, ArrowUTurnRightUpIconSolid as ArrowUTurnRightUpIconSolidClassic, ArrowUTurnRightUpIconThin as ArrowUTurnRightUpIconThinClassic } from "../static/classic/a.js";
import { ArrowUTurnRightUpIconDefault as ArrowUTurnRightUpIconDefaultDuotone, ArrowUTurnRightUpIconLight as ArrowUTurnRightUpIconLightDuotone, ArrowUTurnRightUpIconRegular as ArrowUTurnRightUpIconRegularDuotone, ArrowUTurnRightUpIconThin as ArrowUTurnRightUpIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUTurnRightUpIconLight as ArrowUTurnRightUpIconLightSharp, ArrowUTurnRightUpIconRegular as ArrowUTurnRightUpIconRegularSharp, ArrowUTurnRightUpIconSolid as ArrowUTurnRightUpIconSolidSharp, ArrowUTurnRightUpIconThin as ArrowUTurnRightUpIconThinSharp } from "../static/sharp/a.js";
import { ArrowUTurnRightUpIconLight as ArrowUTurnRightUpIconLightSharpDuotone, ArrowUTurnRightUpIconRegular as ArrowUTurnRightUpIconRegularSharpDuotone, ArrowUTurnRightUpIconSolid as ArrowUTurnRightUpIconSolidSharpDuotone, ArrowUTurnRightUpIconThin as ArrowUTurnRightUpIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUTurnRightUpIconLightClassic,
    "regular": ArrowUTurnRightUpIconRegularClassic,
    "solid": ArrowUTurnRightUpIconSolidClassic,
    "thin": ArrowUTurnRightUpIconThinClassic,
  },
  "duotone": {
    "default": ArrowUTurnRightUpIconDefaultDuotone,
    "light": ArrowUTurnRightUpIconLightDuotone,
    "regular": ArrowUTurnRightUpIconRegularDuotone,
    "thin": ArrowUTurnRightUpIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUTurnRightUpIconLightSharp,
    "regular": ArrowUTurnRightUpIconRegularSharp,
    "solid": ArrowUTurnRightUpIconSolidSharp,
    "thin": ArrowUTurnRightUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUTurnRightUpIconLightSharpDuotone,
    "regular": ArrowUTurnRightUpIconRegularSharpDuotone,
    "solid": ArrowUTurnRightUpIconSolidSharpDuotone,
    "thin": ArrowUTurnRightUpIconThinSharpDuotone,
  },
};

export const ArrowUTurnRightUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
