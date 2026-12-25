import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TelevisionIconLight as TelevisionIconLightClassic, TelevisionIconRegular as TelevisionIconRegularClassic, TelevisionIconSolid as TelevisionIconSolidClassic, TelevisionIconThin as TelevisionIconThinClassic } from "../static/classic/t.js";
import { TelevisionIconDefault as TelevisionIconDefaultDuotone, TelevisionIconLight as TelevisionIconLightDuotone, TelevisionIconRegular as TelevisionIconRegularDuotone, TelevisionIconThin as TelevisionIconThinDuotone } from "../static/duotone/t.js";
import { TelevisionIconDuoSolid as TelevisionIconDuoSolidNotdog, TelevisionIconSolid as TelevisionIconSolidNotdog } from "../static/notdog/t.js";
import { TelevisionIconLight as TelevisionIconLightSharp, TelevisionIconRegular as TelevisionIconRegularSharp, TelevisionIconSolid as TelevisionIconSolidSharp, TelevisionIconThin as TelevisionIconThinSharp } from "../static/sharp/t.js";
import { TelevisionIconLight as TelevisionIconLightSharpDuotone, TelevisionIconRegular as TelevisionIconRegularSharpDuotone, TelevisionIconSolid as TelevisionIconSolidSharpDuotone, TelevisionIconThin as TelevisionIconThinSharpDuotone } from "../static/sharp-duotone/t.js";
import { TelevisionIconDuoRegular as TelevisionIconDuoRegularSlab, TelevisionIconPressDuoRegular as TelevisionIconPressDuoRegularSlab, TelevisionIconPressRegular as TelevisionIconPressRegularSlab, TelevisionIconRegular as TelevisionIconRegularSlab } from "../static/slab/t.js";
import { TelevisionIconDuoSemibold as TelevisionIconDuoSemiboldUtility, TelevisionIconFillSemibold as TelevisionIconFillSemiboldUtility, TelevisionIconSemibold as TelevisionIconSemiboldUtility } from "../static/utility/t.js";
import { TelevisionIconSemibold as TelevisionIconSemiboldWhiteboard } from "../static/whiteboard/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TelevisionIconLightClassic,
    "regular": TelevisionIconRegularClassic,
    "solid": TelevisionIconSolidClassic,
    "thin": TelevisionIconThinClassic,
  },
  "duotone": {
    "default": TelevisionIconDefaultDuotone,
    "light": TelevisionIconLightDuotone,
    "regular": TelevisionIconRegularDuotone,
    "thin": TelevisionIconThinDuotone,
  },
  "notdog": {
    "duo-solid": TelevisionIconDuoSolidNotdog,
    "solid": TelevisionIconSolidNotdog,
  },
  "sharp": {
    "light": TelevisionIconLightSharp,
    "regular": TelevisionIconRegularSharp,
    "solid": TelevisionIconSolidSharp,
    "thin": TelevisionIconThinSharp,
  },
  "sharp-duotone": {
    "light": TelevisionIconLightSharpDuotone,
    "regular": TelevisionIconRegularSharpDuotone,
    "solid": TelevisionIconSolidSharpDuotone,
    "thin": TelevisionIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": TelevisionIconDuoRegularSlab,
    "press-duo-regular": TelevisionIconPressDuoRegularSlab,
    "press-regular": TelevisionIconPressRegularSlab,
    "regular": TelevisionIconRegularSlab,
  },
  "utility": {
    "duo-semibold": TelevisionIconDuoSemiboldUtility,
    "fill-semibold": TelevisionIconFillSemiboldUtility,
    "semibold": TelevisionIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": TelevisionIconSemiboldWhiteboard,
  },
};

export const TelevisionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
